<template>
  <div
    v-if="data"
    class="BlockInlineImage LayoutHelper container mx-auto"
  >
    <div class="lg:BaseGrid lg:px-0 px-4">
      <!-- the image -->
      <div
        v-if="theImageData"
        class="lg:mb-0 lg:w-full sm:w-xl lg:mt-0 lg:pr-4 2xl:pr-0 col-span-5 mx-auto mt-8 mb-8"
        :class="data.alignTo === 'right' ? 'col-start-8 lg:order-2' : 'col-start-1 lg:order-1'"
      >
        <!-- should accommodate any size/shape image without cropping -->
        <MixinFancybox
          v-if="theImageData"
          :src="theImageData.original || theImageData.src?.url"
          :caption="theImageData.caption"
          :credit="theImageData.credit"
          :detail-url="theImageData.detailUrl"
        >
          <BaseImagePlaceholder aspect-ratio="none">
            <BaseImage
              v-if="theImageData && theImageData.src"
              :src="theImageData.src.url"
              :srcset="theSrcSet"
              :width="theImageData.src.width"
              :height="theImageData.src.height"
              image-class="w-full h-auto"
              :alt="theImageData.alt"
              loading="lazy"
            />
          </BaseImagePlaceholder>
        </MixinFancybox>
        <BaseImageCaption
          v-if="hasCaptionArea"
          class="lg:mt-3 mt-2"
          :data="theImageData"
        />
      </div>

      <!-- the text -->
      <div
        v-if="data.text"
        class="flex col-span-5"
        :class="data.alignTo === 'right' ? 'col-start-3 lg:order-1' : 'col-start-6 lg:order-2'"
      >
        <BlockText
          class="flex-1 max-width-0"
          :variant="variant"
          :text="data.text"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { BlockData, ImageObject } from '../../interfaces'
import { mixinGetSrcSet } from './../../utils/mixins'
import MixinFancybox from './../MixinFancybox/MixinFancybox.vue'
import BaseImagePlaceholder from './../BaseImagePlaceholder/BaseImagePlaceholder.vue'
import BaseImage from './../BaseImage/BaseImage.vue'
import BaseImageCaption from './../BaseImageCaption/BaseImageCaption.vue'
import BlockText, { type VariantKey as BlockTextVariantKey } from './../BlockText/BlockText.vue'

export type BlockInlineImageData = BlockData & {
  /** rich text */
  text?: string
  caption?: string
  displayCaption: boolean
  image?: ImageObject
  alignTo: 'left' | 'right'
}

export default defineComponent({
  name: 'BlockInlineImage',
  components: {
    MixinFancybox,
    BlockText,
    BaseImagePlaceholder,
    BaseImage,
    BaseImageCaption
  },
  props: {
    data: {
      type: Object as PropType<BlockInlineImageData>,
      required: false,
      default: undefined
    },
    /**
     * Adjusts text size and vertical spacing. Corresponds with the same variants in `BlockText`
     */
    variant: {
      type: String as PropType<BlockTextVariantKey>,
      default: 'large'
    }
  },
  computed: {
    theCaption(): string | undefined {
      if (
        this.data &&
        this.data.caption &&
        this.data.caption.length > 2 &&
        this.data.displayCaption
      ) {
        return this.data.caption
      } else if (
        this.data &&
        this.data.image?.caption &&
        this.data.image.caption.length > 2 &&
        this.data.displayCaption
      ) {
        return this.data.image.caption
      }
      return undefined
    },
    // reform the image data object with the computed caption
    theImageData(): Partial<ImageObject> | null {
      if (this.data?.image) {
        return {
          ...this.data?.image,
          caption: this.theCaption
        }
      }
      return null
    },
    hasCaptionArea(): string | false | undefined {
      if (this.data && this.data.image) {
        return this.theCaption || this.data.image.credit || this.data.image.detailUrl
      }
      return false
    },
    theSrcSet() {
      return this.theImageData
        ? mixinGetSrcSet(this.theImageData)
          ? mixinGetSrcSet(this.theImageData)
          : this.theImageData.srcSet
        : undefined
    }
  }
})
</script>

<style lang="scss">
@import '@explorer-1/common/src/scss/components/BlockInlineImage';
</style>
