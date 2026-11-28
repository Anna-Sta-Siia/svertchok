import {
  useEffect,
  type RefObject,
} from 'react'

import '../styles/brand-scrollbar.css'


const SCROLLBAR_HIT_AREA =
  14


export default function useBrandScrollbar(
  ref:
    RefObject<HTMLElement | null>,
  enabled = true,
) {
  useEffect(
    () => {
      if (!enabled) {
        return
      }


      const currentElement =
        ref.current


      if (
        currentElement ===
        null
      ) {
        return
      }


      /*
       * Keep a non-null HTMLElement
       * for every event callback.
       *
       * This avoids older TypeScript
       * versions losing the narrowing
       * inside nested functions.
       */
      const element:
        HTMLElement =
        currentElement


      let isPressed =
        false


      function hasVerticalScrollbar() {
        return (
          element.scrollHeight >
          element.clientHeight + 1
        )
      }


      function isInsideScrollbar(
        clientX: number,
        clientY: number,
      ) {
        if (
          !hasVerticalScrollbar()
        ) {
          return false
        }


        const rect =
          element.getBoundingClientRect()


        const nativeScrollbarWidth =
          Math.max(
            element.offsetWidth -
              element.clientWidth,
            0,
          )


        const hitWidth =
          Math.max(
            nativeScrollbarWidth,
            SCROLLBAR_HIT_AREA,
          )


        return (
          clientX >=
            rect.right -
              hitWidth &&
          clientX <=
            rect.right + 1 &&
          clientY >=
            rect.top &&
          clientY <=
            rect.bottom
        )
      }


      function setActive(
        active: boolean,
      ) {
        element.classList.toggle(
          'is-scrollbar-active',
          active,
        )
      }


      function handlePointerMove(
        event: PointerEvent,
      ) {
        if (isPressed) {
          setActive(
            true,
          )
          return
        }


        setActive(
          isInsideScrollbar(
            event.clientX,
            event.clientY,
          ),
        )
      }


      function handlePointerDown(
        event: PointerEvent,
      ) {
        if (
          isInsideScrollbar(
            event.clientX,
            event.clientY,
          )
        ) {
          isPressed =
            true

          setActive(
            true,
          )
        }
      }


      function handlePointerUp(
        event: PointerEvent,
      ) {
        isPressed =
          false


        setActive(
          isInsideScrollbar(
            event.clientX,
            event.clientY,
          ),
        )
      }


      function handleWindowBlur() {
        isPressed =
          false

        setActive(
          false,
        )
      }


      window.addEventListener(
        'pointermove',
        handlePointerMove,
        true,
      )

      window.addEventListener(
        'pointerdown',
        handlePointerDown,
        true,
      )

      window.addEventListener(
        'pointerup',
        handlePointerUp,
        true,
      )

      window.addEventListener(
        'pointercancel',
        handleWindowBlur,
        true,
      )

      window.addEventListener(
        'blur',
        handleWindowBlur,
      )


      return () => {
        setActive(
          false,
        )

        window.removeEventListener(
          'pointermove',
          handlePointerMove,
          true,
        )

        window.removeEventListener(
          'pointerdown',
          handlePointerDown,
          true,
        )

        window.removeEventListener(
          'pointerup',
          handlePointerUp,
          true,
        )

        window.removeEventListener(
          'pointercancel',
          handleWindowBlur,
          true,
        )

        window.removeEventListener(
          'blur',
          handleWindowBlur,
        )
      }
    },
    [
      enabled,
      ref,
    ],
  )
}
