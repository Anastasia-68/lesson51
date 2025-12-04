import { useRef } from 'react'
import { useIdleTimer } from 'react-idle-timer'


export function useIdle({onIdle, timeout = 1000 * 60 * 1, debounce = 500}){
const idleRef = useRef(null)


useIdleTimer({
ref: idleRef,
timeout,
onIdle,
debounce
})


return {idleRef}
}