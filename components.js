/* Vue 3 mengisi tiga bagian halaman dan mengatur dialog native.
   Fungsi render dipakai agar HTML lokal tidak perlu dikompilasi oleh browser. */
(() => {
  'use strict';

  const { createApp, defineComponent, h, ref, shallowRef, onMounted, nextTick, Teleport } = Vue;
  const git = document.querySelector('[data-link="github"]').href.replace(/\/$/, '');
  const external = { target: '_blank', rel: 'noopener noreferrer' };
  const certPath = 'assets/certificates/';
  const picture = item => 'assets/images/projects/' + item.id + '.webp';
  const icon = name => h('svg', { class: 'icon', 'aria-hidden': true }, [h('use', { href: '#' + name })]);
  const tags = values => h('ul', { class: 'tags', 'aria-label': 'Teknologi' },
    values.map(tag => h('li', { key: tag }, tag)));

  function options(label, values, current) {
    return h('div', { class: 'options', role: 'group', 'aria-label': label },
      values.map((text, index) => h('button', {
        type: 'button', key: text, 'aria-pressed': current.value === index,
        onClick: () => { current.value = index; }
      }, text)));
  }

  const Profile = defineComponent({
    setup() {
      const tab = ref(0);
      return () => [
        options('Informasi tentang Restu', profileSections.map(group => group.label), tab),
        h('dl', { class: 'skills', key: tab.value, 'aria-live': 'polite' },
          profileSections[tab.value].items.map(item => h('div', { key: item.title }, [
            h('dt', [icon(item.icon), item.title]), h('dd', item.body)
          ])))
      ];
    }
  });

  function projectCard(item, show) {
    return h('article', { key: item.id, class: 'project' }, [
      h('div', { class: ['cover', 'cover-' + item.id] }, [
        h('div', { class: 'poster-brand', 'aria-hidden': 'true' }, [
          h('svg', [h('use', { href: '#symbol-' + item.id })]), item.wordmark || item.title
        ]),
        h('div', { class: 'poster-frame' }, [
          h('img', { src: picture(item), alt: item.imageAlt, width: item.size[0], height: item.size[1] })
        ])
      ]),
      h('h3', [h('button', {
        class: 'project-trigger', type: 'button', 'aria-haspopup': 'dialog',
        onClick: e => show(item, 'project', e.currentTarget)
      }, [item.title, icon('plus')])]),
      h('p', item.summary),
      tags(item.stack)
    ]);
  }

  function certificateCard(item, show) {
    return h('li', { key: item.id }, [h('button', {
      type: 'button', class: 'cert', 'aria-haspopup': 'dialog',
      onClick: e => show(item, 'certificate', e.currentTarget)
    }, [
      h('img', { loading: 'lazy', src: certPath + 'previews/' + item.id + '.webp', alt: '', width: 250, height: 177 }),
      h('span', { class: 'cert-label' }, [h('strong', item.title), h('small', item.event + ' · ' + item.date)]),
      icon('view')
    ])]);
  }

  const Demo = defineComponent({
    props: { project: Object },
    setup(props) {
      const container = ref(null);
      onMounted(() => projectDemos[props.project.id](container.value));
      return () => h('div', { class: 'demo', ref: container });
    }
  });

  const ProjectDetail = defineComponent({
    props: { item: Object, expand: Function },
    setup(props) {
      const mode = ref(0);
      const project = props.item;
      const image = picture(project);
      const hasDemo = typeof projectDemos[project.id] === 'function';
      return () => [
        h('h2', { id: 'dialog-title' }, project.title),
        tags(project.stack),
        h('p', { class: 'detail-description' }, project.detail),
        hasDemo && options('Tampilan proyek', ['Gambar proyek', 'Coba simulasi'], mode),
        h('figure', { class: 'preview-pane', hidden: mode.value !== 0 }, [
          h('button', {
            type: 'button', class: 'preview-open', 'aria-label': 'Perbesar gambar ' + project.title,
            'aria-haspopup': 'dialog', onClick: () => props.expand(image, project.title, project.imageAlt)
          }, [
            h('img', { src: image, width: project.size[0], height: project.size[1], alt: project.imageAlt }),
            h('span', [icon('expand')])
          ]),
          h('figcaption', project.caption)
        ]),
        hasDemo && h('div', { hidden: mode.value !== 1, class: 'demo-pane' }, [h(Demo, { project })]),
        project.repo
          ? h('a', { class: 'button primary source', href: git + '/' + encodeURIComponent(project.repo), ...external },
              [icon('github'), 'Lihat kode di GitHub'])
          : h('button', { type: 'button', class: 'button primary source', 'aria-haspopup': 'dialog',
              onClick: () => props.expand(image, project.title, project.imageAlt) },
              [icon('expand'), 'Lihat dasbor penuh'])
      ];
    }
  });

  function CertificateDetail({ item, expand }) {
    const format = item.format || 'pdf';
    const original = certPath + 'originals/' + item.id + '.' + format;
    return [
      h('h2', { id: 'dialog-title' }, item.fullTitle || item.title),
      h('p', { class: 'cert-meta' }, item.issuer + ' · Peserta'),
      h('div', { class: 'paper-pages' }, Array.from({ length: item.pages || 1 }, (_, index) => {
        const src = format === 'pdf' ? certPath + 'previews/' + item.id + '-' + (index + 1) + '.jpg' : original;
        const alt = index ? 'Lampiran materi kursus' : 'Sertifikat Restu Adrian untuk ' + item.title;
        return h('button', {
          type: 'button', key: src, class: 'preview-open', 'aria-label': 'Perbesar halaman ' + (index + 1),
          'aria-haspopup': 'dialog', onClick: () => expand(src, item.title, alt)
        }, [h('img', { src, alt, width: 1550, height: 1096 })]);
      })),
      h('a', { class: 'button primary source', href: original, ...external },
        [icon('file'), format === 'pdf' ? 'Buka PDF asli' : 'Buka gambar asli'])
    ];
  }

  // Pembaca gambar memakai ukuran asli saat diperbesar. Gambar dapat digeser di HP.
  const Viewer = defineComponent({
    props: { media: Object },
    emits: ['dismiss'],
    setup(props, { emit }) {
      const viewer = ref(null);
      const scroller = ref(null);
      const zoomed = ref(false);
      function toggle() {
        zoomed.value = !zoomed.value;
        nextTick(() => {
          scroller.value.scrollTo(0, 0);
          if (zoomed.value) scroller.value.focus({ preventScroll: true });
        });
      }
      onMounted(() => viewer.value.showModal());
      return () => h('dialog', {
        class: 'viewer', ref: viewer, 'aria-labelledby': 'media-title',
        onClose: () => emit('dismiss'),
        onClick: e => { if (e.target === viewer.value) viewer.value.close(); }
      }, [
        h('div', { class: 'viewer-tools' }, [
          h('h3', { id: 'media-title' }, props.media.title),
          h('button', { class: 'button zoom-control', type: 'button', onClick: toggle },
            [icon(zoomed.value ? 'zoom-out' : 'zoom-in'), zoomed.value ? 'Perkecil' : 'Perbesar']),
          h('button', { class: 'icon-btn', type: 'button', autofocus: true, 'aria-label': 'Tutup gambar',
            onClick: () => viewer.value.close() }, [icon('close')])
        ]),
        h('div', {
          ref: scroller, class: ['viewer-image', { zoomed: zoomed.value }],
          tabindex: 0, role: 'region', 'aria-label': props.media.alt,
          onKeydown: event => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
          }
        }, [h('img', { src: props.media.src, alt: props.media.alt, onClick: toggle })])
      ]);
    }
  });

  createApp({
    setup() {
      const modal = ref(null);
      const active = shallowRef(null);
      const media = shallowRef(null);
      function show(item, kind, opener) {
        active.value = { item, kind, opener };
        nextTick(() => { modal.value.showModal(); modal.value.scrollTop = 0; });
      }
      function expand(src, title, alt) {
        media.value = { src, title, alt };
      }
      function clear() {
        if (modal.value.open) return;
        active.value?.opener.focus({ preventScroll: true });
        active.value = null;
      }
      return () => [
        h(Teleport, { to: '#project-grid' }, projects.map(item => projectCard(item, show))),
        h(Teleport, { to: '#cert-list' }, certificates.map(item => certificateCard(item, show))),
        h(Teleport, { to: '#profile-panel' }, [h(Profile)]),
        h('dialog', {
          id: 'detail', ref: modal, 'data-kind': active.value?.kind, 'aria-labelledby': 'dialog-title',
          onClose: clear, onClick: e => { if (e.target === modal.value) modal.value.close(); }
        }, [h('div', { class: 'dialog-panel' }, [
          active.value && h('div', { class: 'detail-toolbar' }, [
            h('p', { class: 'detail-eyebrow' },
              (active.value.item.type || active.value.item.event) + ' · ' + active.value.item.date),
            h('button', { type: 'button', class: 'icon-btn close', 'aria-label': 'Tutup', autofocus: true,
              onClick: () => modal.value.close() }, [icon('close')])
          ]),
          active.value && h('div', { class: 'dialog-content' }, [
            h(active.value.kind === 'project' ? ProjectDetail : CertificateDetail,
              { key: active.value.item.id, item: active.value.item, expand })
          ])
        ])]),
        media.value && h(Viewer, { media: media.value, onDismiss: () => { media.value = null; } })
      ];
    }
  }).mount('#detail-host');
})();
