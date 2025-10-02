import { describe, it, expect } from 'vitest'
import { getUserId } from '../users'

describe('getUserId', () => {
    it('devuelve null para undefined', () => {
      expect(getUserId(undefined)).toBe(null)
    })
    
    it('devuelve el string si user es string', () => {
      expect(getUserId('abc123')).toBe('abc123')
    })
    
    it('extrae _id si user es objeto', () => {
      const user = { 
        _id: 'xyz789', 
        firstName: 'John', 
        lastName: 'Doe' 
      }
      expect(getUserId(user)).toBe('xyz789')
    })
  })