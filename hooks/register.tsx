import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Deep-ocean grays tinted toward the teal of the streamlines.
const { theme, problems } = makeColors({
  label: 'Kuroshio',
  only: 'dark',
  roles: { accent: '#3fb8b0', danger: '#e0675c', success: '#7cc49a', warning: '#d9b45a', pro: '#8f8fe0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#05080a',
        'surface-1': '#0b1114',
        'surface-2': '#10181c',
        'surface-3': '#152025',
        'text-primary': '#e8f1ee',
        'text-secondary': '#b9cbc6',
        'text-muted': '#8fa39e',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'kuroshio', glass: { blur: 10, tint: '#05080a', opacity: 0.45 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Streamlines of the Kuroshio Extension meandering east from Japan" />
  })
}
