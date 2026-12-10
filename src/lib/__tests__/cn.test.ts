import { cn } from '../cn'

describe('cn', () => {
  it('lets a later Tailwind utility win a conflict', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })

  it('drops falsy classes', () => {
    expect(cn('flex', false, undefined, 'gap-2')).toBe('flex gap-2')
  })
})
