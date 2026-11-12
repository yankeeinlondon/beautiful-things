/**
 * BtTablePagination Component Tests
 *
 * Tests for the table pagination controls component.
 * Covers button states, page change events, ARIA attributes, and slot customization.
 */

import PaginationPreviousButtonHost from '../../../tests/fixtures/rendering/PaginationPreviousButtonHost.vue'
import PaginationNextButtonHost from '../../../tests/fixtures/rendering/PaginationNextButtonHost.vue'
import PaginationPageInfoHost from '../../../tests/fixtures/rendering/PaginationPageInfoHost.vue'
import PaginationScopedPageInfoHost from '../../../tests/fixtures/rendering/PaginationScopedPageInfoHost.vue'
import PaginationOverrideHost from '../../../tests/fixtures/rendering/PaginationOverrideHost.vue'

import { describe, it, expect } from 'vitest'
import { mount } from '../../../tests/support/mount'
import BtTablePagination from './BtTablePagination.vue'

describe('BtTablePagination', () => {
  describe('Rendering', () => {
    it('renders pagination controls with correct structure', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 1,
          totalPages: 5,
        },
      })

      expect(wrapper.find('nav.bt-pagination').exists()).toBe(true)
      expect(wrapper.findAll('button.bt-pagination-btn')).toHaveLength(2)
      expect(wrapper.find('.bt-pagination-info').exists()).toBe(true)
    })

    it('displays correct page information', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      expect(wrapper.find('.bt-pagination-info').text()).toBe('Page 2 of 5')
    })

    it('renders previous and next buttons with correct text', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const buttons = wrapper.findAll('button.bt-pagination-btn')
      expect(buttons[0].text()).toBe('Previous')
      expect(buttons[1].text()).toBe('Next')
    })
  })

  describe('Button States', () => {
    it('disables previous button on first page', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 1,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      expect(prevButton.attributes('disabled')).toBeDefined()
    })

    it('enables previous button when not on first page', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      expect(prevButton.attributes('disabled')).toBeUndefined()
    })

    it('disables next button on last page', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 5,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.attributes('disabled')).toBeDefined()
    })

    it('enables next button when not on last page', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.attributes('disabled')).toBeUndefined()
    })

    it('disables all buttons when disabled prop is true', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
          disabled: true,
        },
      })

      const buttons = wrapper.findAll('button.bt-pagination-btn')
      buttons.forEach((button) => {
        expect(button.attributes('disabled')).toBeDefined()
      })
    })
  })

  describe('Page Change Events', () => {
    it('emits page-change event when next button clicked', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      await nextButton.trigger('click')

      expect(wrapper.emitted('page-change')).toBeTruthy()
      expect(wrapper.emitted('page-change')?.[0]).toEqual([3])
    })

    it('emits page-change event when previous button clicked', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 3,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      await prevButton.trigger('click')

      expect(wrapper.emitted('page-change')).toBeTruthy()
      expect(wrapper.emitted('page-change')?.[0]).toEqual([2])
    })

    it('emits next event when next button clicked', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      await nextButton.trigger('click')

      expect(wrapper.emitted('next')).toBeTruthy()
    })

    it('emits previous event when previous button clicked', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      await prevButton.trigger('click')

      expect(wrapper.emitted('previous')).toBeTruthy()
    })

    it('does not emit events when disabled buttons are clicked', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 1,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      await prevButton.trigger('click')

      expect(wrapper.emitted('page-change')).toBeFalsy()
      expect(wrapper.emitted('previous')).toBeFalsy()
    })

    it('does not emit events when component is disabled', async () => {
      const wrapper = mount(BtTablePagination, {
        events: ['page-change', 'previous', 'next'],
        props: {
          currentPage: 2,
          totalPages: 5,
          disabled: true,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      await nextButton.trigger('click')

      expect(wrapper.emitted('page-change')).toBeFalsy()
      expect(wrapper.emitted('next')).toBeFalsy()
    })
  })

  describe('ARIA Attributes', () => {
    it('has correct navigation role and label', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const nav = wrapper.find('nav.bt-pagination')
      expect(nav.attributes('role')).toBe('navigation')
      expect(nav.attributes('aria-label')).toBe('Table pagination')
    })

    it('has correct aria-label on previous button when enabled', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 3,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      expect(prevButton.attributes('aria-label')).toBe('Go to page 2 (previous)')
    })

    it('has correct aria-label on previous button when disabled', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 1,
          totalPages: 5,
        },
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      expect(prevButton.attributes('aria-label')).toBe('Previous page (unavailable - first page)')
    })

    it('has correct aria-label on next button when enabled', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.attributes('aria-label')).toBe('Go to page 3 (next)')
    })

    it('has correct aria-label on next button when disabled', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 5,
          totalPages: 5,
        },
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.attributes('aria-label')).toBe('Next page (unavailable - last page)')
    })

    it('has aria-live region on page info', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const pageInfo = wrapper.find('.bt-pagination-info')
      expect(pageInfo.attributes('role')).toBe('status')
      expect(pageInfo.attributes('aria-live')).toBe('polite')
    })

    it('has correct aria-label on page info', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const pageInfo = wrapper.find('.bt-pagination-info')
      expect(pageInfo.attributes('aria-label')).toBe('Page 2 of 5')
    })
  })

  describe('Slot Customization', () => {
    it('renders custom prev-button slot content', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
        host: PaginationPreviousButtonHost,
      })

      const prevButton = wrapper.findAll('button.bt-pagination-btn')[0]
      expect(prevButton.find('.custom-prev').exists()).toBe(true)
      expect(prevButton.text()).toBe('← Prev')
    })

    it('renders custom next-button slot content', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
        host: PaginationNextButtonHost,
      })

      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.find('.custom-next').exists()).toBe(true)
      expect(nextButton.text()).toBe('Next →')
    })

    it('renders custom page-info slot content', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
        host: PaginationPageInfoHost,
      })

      const pageInfo = wrapper.find('.bt-pagination-info')
      expect(pageInfo.find('.custom-info').exists()).toBe(true)
      expect(pageInfo.text()).toBe('Custom Page Info')
    })

    it('passes correct props to page-info scoped slot', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 3,
          totalPages: 7,
        },
        host: PaginationScopedPageInfoHost,
      })

      const pageInfo = wrapper.find('.bt-pagination-info')
      expect(pageInfo.text()).toContain('3')
      expect(pageInfo.text()).toContain('7')
    })

    it('renders custom default slot for complete override', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
        host: PaginationOverrideHost,
      })

      expect(wrapper.find('.custom-pagination').exists()).toBe(true)
      expect(wrapper.text()).toBe('Completely custom')
      // Standard buttons should not exist when default slot is used
      expect(wrapper.findAll('button.bt-pagination-btn')).toHaveLength(0)
    })
  })

  describe('Edge Cases', () => {
    it('handles single page correctly', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 1,
          totalPages: 1,
        },
      })

      const buttons = wrapper.findAll('button.bt-pagination-btn')
      // Both buttons should be disabled
      expect(buttons[0].attributes('disabled')).toBeDefined()
      expect(buttons[1].attributes('disabled')).toBeDefined()
      expect(wrapper.find('.bt-pagination-info').text()).toBe('Page 1 of 1')
    })

    it('handles zero total pages gracefully', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 1,
          totalPages: 0,
        },
      })

      expect(wrapper.find('.bt-pagination-info').text()).toBe('Page 1 of 0')
      // Both buttons should be disabled since we can't navigate
      const nextButton = wrapper.findAll('button.bt-pagination-btn')[1]
      expect(nextButton.attributes('disabled')).toBeDefined()
    })

    it('maintains button type attribute', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const buttons = wrapper.findAll('button.bt-pagination-btn')
      buttons.forEach((button) => {
        expect(button.attributes('type')).toBe('button')
      })
    })
  })

  describe('Keyboard Accessibility', () => {
    it('buttons are keyboard accessible (naturally)', () => {
      const wrapper = mount(BtTablePagination, {
        props: {
          currentPage: 2,
          totalPages: 5,
        },
      })

      const buttons = wrapper.findAll('button')
      // All elements are native buttons, so they're naturally keyboard accessible
      expect(buttons.length).toBeGreaterThan(0)
      buttons.forEach((button) => {
        expect(button.element.tagName).toBe('BUTTON')
      })
    })
  })
})
