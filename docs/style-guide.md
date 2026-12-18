// =================================
// DESIGN SYSTEM - TOKENS
// =================================

$color-bg: #0B1219
$color-surface: #1B2836
$color-border: #2A3A4A

$color-text: #EDEDEF
$color-text-secondary: #94A3B8

$color-accent: #E5CD9A
$color-accent-hover: #F2E0B6
$color-warning: #D97757

$font-primary: "Roboto", sans-serif
$font-display: "Roboto Condensed", "Roboto", sans-serif

$focus-ring: 2px solid $color-accent

// =================================
// MIXINS
// =================================

@mixin focus-visible($offset: 2px)
  &:focus-visible
    outline: $focus-ring
    outline-offset: $offset

// =================================
// GLOBAL
// =================================

*, *::before, *::after
  box-sizing: border-box

body
  margin: 0
  background: $color-bg
  color: $color-text
  font-family: $font-primary
  font-weight: 400
  font-size: 16px
  line-height: 1.6

// =================================
// TYPOGRAPHY
// =================================

h1
  font-family: $font-display
  font-weight: 700
  font-size: 40px
  line-height: 1.15

h2
  font-family: $font-primary
  font-weight: 700
  font-size: 28px
  line-height: 1.25

h3
  font-family: $font-primary
  font-weight: 500
  font-size: 20px
  line-height: 1.3

.meta
  color: $color-text-secondary
  font-weight: 500
  font-size: 14px
  line-height: 1.4

.warning
  color: $color-warning

// =================================
// CARDS
// =================================

.card
  background: $color-surface
  border: 1px solid $color-border

// =================================
// BUTTONS
// =================================

.btn
  display: inline-flex
  align-items: center
  justify-content: center
  min-height: 44px
  padding: 0 20px
  font-family: $font-primary
  font-weight: 700
  font-size: 16px
  line-height: 1.2
  text-decoration: none
  cursor: pointer
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease

  @include focus-visible(3px)

  &-primary
    background: $color-accent
    border: 1px solid $color-accent
    color: $color-bg

    &:hover
      background: $color-accent-hover
      border-color: $color-accent-hover

  &-secondary
    background: transparent
    border: 1px solid $color-accent
    color: $color-accent

    &:hover
      background: $color-accent
      color: $color-bg

// =================================
// FORM FIELDS
// =================================

input:not([type="checkbox"]):not([type="radio"]), select, textarea
  width: 100%
  min-height: 44px
  padding: 8px 12px
  background: $color-bg
  border: 1px solid $color-text-secondary
  color: $color-text
  font-family: $font-primary
  font-size: 16px
  line-height: 1.6

  &::placeholder
    color: $color-text-secondary

  @include focus-visible(2px)

textarea
  min-height: 100px
  resize: vertical