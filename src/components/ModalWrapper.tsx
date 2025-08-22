import type { PropsWithChildren } from 'react'

export default function ModalWrapper({ children }: PropsWithChildren) {
  return (
    <div className='modalWrapper'>
      <div className='modalContainer'>
        {children}
      </div>
    </div>
  )
}
