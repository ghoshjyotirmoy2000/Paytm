'use client'

import { useRecoilState } from 'recoil'
import {userAtom} from '@repo/store'

export default function Profile() {
  const [user, setUser] = useRecoilState(userAtom)

  return (
    <div>
      <h1>{user.name || 'No user set'}</h1>
      <p>{user.email || 'No email set'}</p>
      <button onClick={() => setUser({
        id: '1',
        name: 'John',
        email: 'john@gmail.com'
      })}>
        Set User
      </button>
    </div>
  )
}