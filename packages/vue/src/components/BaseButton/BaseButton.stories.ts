import BaseButton from './BaseButton.vue'
import IconNext from './../Icons/IconNext.vue'
import IconPrev from './../Icons/IconPrev.vue'

// TODO: add the rest of the button stories (icons, disabled, etc.)
export default {
  title: 'Components/Base/BaseButton',
  component: BaseButton,
  excludeStories: /.*(Data)$/,
  parameters: {
    slots: {
      default: 'The contents of the button, usually text. Override with `<template #default>`',
      iconLeft: 'Appears to the left of the `default` slot. Override with `<template #iconLeft>`',
      iconRight: 'Appears to the right of the `default` slot. Override with `<template #iconRight>`'
    },
    docs: {
      description: {
        component: 'Simple button with style variations.'
      }
    }
  }
}

export const BaseButtonData = {
  ariaLabel: 'Link to learn more',
  compact: false,
  disabled: false,
  to: '/',
  default: 'Button'
}

export const BaseStory = {
  name: 'Primary Button',
  args: {
    ...BaseButtonData,
    variant: 'primary'
  }
}
export const SecondaryButton = {
  args: {
    ...BaseButtonData,
    variant: 'secondary'
  }
}
export const DarkButton = {
  args: {
    ...BaseButtonData,
    variant: 'dark'
  },
  decorators: [
    () => ({
      template: `<div id="storyRoot" class="p-8 bg-gray-dark edu:bg-primary-dark"><story/></div>`
    })
  ]
}

export const IconLeft = {
  args: {
    ...BaseButtonData,
    compact: true
  },
  parameters: {
    slots: {
      iconLeft: {
        description:
          'Appears to the left of the `default` slot. Override with `<template #iconLeft>`',
        components: { IconPrev },
        template: `<IconPrev class="text-xs mr-2" />`
      }
    }
  }
}

export const IconRight = {
  args: {
    ...BaseButtonData,
    compact: true
  },
  parameters: {
    slots: {
      iconRight: {
        description:
          'Appears to the right of the `default` slot. Override with `<template #iconRight>`',
        components: { IconNext },
        template: `<IconNext class="text-xs ml-2" />`
      }
    }
  }
}
