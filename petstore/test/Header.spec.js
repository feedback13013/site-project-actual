import { shallowMount, createLocalVue } from '@vue/test-utils'
import Header from '../src/components/Header.vue'
import Vuex from 'vuex'

const localVue = createLocalVue()
localVue.use(Vuex)

describe('Header.vue', () => {
  let store

  beforeEach(() => {
    store = new Vuex.Store({
      getters: {},
      mutations: {}
    })
  })

  it('Check prop was sent over correctly to Header', () => {
    const cartItemCount = 10
    const wrapper = shallowMount(Header, {
      store, localVue, propsData: { cartItemCount }
    })
    expect(wrapper.vm.cartItemCount).toBe(cartItemCount)
  })

  it('Check cartItemCount text is properly displayed', () => {
    const cartItemCount = 10
    const wrapper = shallowMount(Header, {
      store, localVue, propsData: { cartItemCount }
    })
    const p = wrapper.find('span')
    expect(p.text()).toContain(String(cartItemCount))
  })

  it('Check if navbar class is added to first div', () => {
    const cartItemCount = 10
    const wrapper = shallowMount(Header, {
      store, localVue, propsData: { cartItemCount }
    })
    const p = wrapper.findAll('div').at(0)
    expect(p.classes()).toContain('navbar')
  })
})
