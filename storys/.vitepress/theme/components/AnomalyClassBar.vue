<script setup>
import { computed } from 'vue'

const props = defineProps({
  itemNumber: {
    type: String,
    default: ''
  },
  clearance: {
    type: [Number, String],
    default: 1,
    validator: (v) => ['1', '2', '3', '4', '5', '6', 1, 2, 3, 4, 5, 6].includes(v)
  },
  containerClass: {
    type: String,
    default: 'Safe'
  },
  secondaryClass: {
    type: String,
    default: ''
  },
  disruptionClass: {
    type: String,
    default: 'Dark'
  },
  riskClass: {
    type: String,
    default: 'Notice'
  },
  american: {
    type: Boolean,
    default: false
  },
  secondaryIcon: {
    type: String,
    default: ''
  },
  titleLevel: { type: Number, default: 2 },
  hideTitle: { type: Boolean, default: true }
})

const slug = computed(() =>
  props.itemNumber
    ? props.itemNumber.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    : ''
)

const headingTag = computed(() => `h${props.titleLevel}`)

const containerClasses = computed(() => {
  const classes = [`clear-${props.clearance}`]
  if (props.containerClass) classes.push(props.containerClass.toLowerCase())
  if (props.disruptionClass) classes.push(props.disruptionClass.toLowerCase())
  if (props.riskClass) classes.push(props.riskClass.toLowerCase())
  if (props.american) classes.push('american')
  return classes
})

const secondaryClassList = computed(() => {
  if (props.secondaryClass) {
    return [props.secondaryClass.toLowerCase(), 'has-secondary']
  }
  return []
})

const secondaryIconStyle = computed(() => {
  if (props.secondaryIcon) {
    return { '--secondary-icon': `url("${props.secondaryIcon}")` }
  }
  return {}
})
</script>

<template>
  <div
    class="anom-bar-container"
    :class="[containerClasses, secondaryClassList]"
    :style="secondaryIconStyle"
  >
    <div class="anom-bar">
          <component :is="headingTag" v-if="itemNumber" :id="slug" class="anom-bar-heading" :class="{ 'anom-bar-heading--hidden': hideTitle }">Item#: {{ itemNumber }}</component>
      <div class="top-box">
        <div class="top-left-box">
          <span class="item">Item#:</span>
          <span class="number">{{ itemNumber }}</span>
        </div>
        <div class="top-center-box">
          <div class="bar-one"></div>
          <div class="bar-two"></div>
          <div class="bar-three"></div>
          <div class="bar-four"></div>
          <div class="bar-five"></div>
          <div class="bar-six"></div>
        </div>
        <div class="top-right-box">
          <div class="level">Level{{ clearance }}</div>
          <div class="clearance"></div>
        </div>
      </div>
      <div class="bottom-box">
        <div class="text-part">
          <div class="main-class">
            <div class="contain-class">
              <div class="class-category">Containment Class:</div>
              <div class="class-text">{{ containerClass }}</div>
            </div>
            <div class="second-class">
              <div class="class-category">Secondary Class:</div>
              <div class="class-text">{{ secondaryClass }}</div>
            </div>
          </div>
          <div class="disrupt-class">
            <div class="class-category">Disruption Class:</div>
            <div class="class-text">{{ disruptionClass }}</div>
          </div>
          <div class="risk-class">
            <div class="class-category">Risk Class:</div>
            <div class="class-text">{{ riskClass }}</div>
          </div>
        </div>
        <div class="diamond-part">
          <div class="danger-diamond">
            <div class="arrows"></div>
            <div class="octagon"></div>
            <div class="quadrants">
              <div class="top-quad"></div>
              <div class="right-quad"></div>
              <div class="left-quad"></div>
              <div class="bottom-quad"></div>
            </div>
            <div class="top-icon"></div>
            <div class="right-icon"></div>
            <div class="left-icon"></div>
            <div class="bottom-icon"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
