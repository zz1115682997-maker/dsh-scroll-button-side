window.__ModuleLoader__.load({
  id: '@local/scroll-button-side',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const css = `
/* Keep the back-to-bottom control out of the message column when the chat
   has a right gutter. The button stays 34px wide and is placed 12px beyond
   the transcript; narrow layouts fall back to the shipped position. */
div[class$="_toBottomSlot"] {
  padding-right: max(
    calc(var(--dsh-composer-side-clearance, 16px) + 16px),
    calc((100% - var(--dsh-chat-content-width, 100%)) / 2 - 46px)
  ) !important;
}

/* A docked Session panel owns the end gutter from 40px past the transcript.
   Keep the button's right edge just before that panel instead of under it. */
div:has([data-session-panel="docked"]) div[class$="_toBottomSlot"] {
  padding-right: max(
    calc(var(--dsh-composer-side-clearance, 16px) + 16px),
    calc((100% - var(--dsh-chat-content-width, 100%)) / 2 - 38px)
  ) !important;
}

/* The overlay form of the Session panel can cover the whole end gutter, so
   leave the control at its shipped position while that panel is open. */
div:has([data-session-panel="overlay"]) div[class$="_toBottomSlot"] {
  padding-right: max(
    calc(var(--dsh-composer-side-clearance, 16px) + 16px),
    calc((100% - var(--dsh-chat-content-width, 100%)) / 2)
  ) !important;
}
`

    function ScrollButtonSideStyle() {
      return h('style', { 'data-dsh-plugin': 'scroll-button-side' }, css)
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'scroll-button-side',
        }, ScrollButtonSideStyle))
      },
    }
  },
})
