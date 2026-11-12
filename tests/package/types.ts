import { createApp, createVaporApp } from 'vue'
import { BtButton as VaporButton } from 'beautiful-things/vapor'
import { BtButton as VdomButton } from 'beautiful-things/vdom'

// Package declarations must work at the corresponding native app boundary.
createVaporApp(VaporButton, { label: 'Vapor' })
createApp(VdomButton, { label: 'VDOM' })

const vaporProps: Parameters<typeof VaporButton>[0] = { label: 'Typed' }
const vdomProps: InstanceType<typeof VdomButton>['$props'] = { label: 'Typed' }
// @ts-expect-error The generated Vapor contract must retain required props.
const missingVaporLabel: Parameters<typeof VaporButton>[0] = {}
// @ts-expect-error The generated VDOM contract must retain required props.
const missingVdomLabel: InstanceType<typeof VdomButton>['$props'] = {}
