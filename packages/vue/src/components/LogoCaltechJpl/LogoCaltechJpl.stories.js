import LogoCaltechJpl from './LogoCaltechJpl.vue'

export default {
  title: 'Foundations/Logos/LogoCaltechJpl',
  component: LogoCaltechJpl,
  argTypes: {
    size: {
      description: 'Use TailwindCSS text size classes to control the size of the logo',
      control: {
        type: 'select'
      },
      options: ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl']
    }
  },
  excludeStories: /.*Data$/,
  parameters: {
    viewMode: 'docs',
    docs: {
      description: {
        component:
          'The Caltech JPL logo as an SVG. Size and color can be specified via tailwind text classes. This will only work with inlined SVG. This will not work when rendering the svg file via an `<img />` element.'
      }
    }
  },
  // render function to apply arbitrary args
  render: (args) => ({
    components: { LogoCaltechJpl },
    setup() {
      return { args }
    },
    template: '<LogoCaltechJpl :class="`${args.size} text-black`" />'
  })
}

export const BaseStory = { args: { size: 'text-base' } }
