import {
  useCallback,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from 'react'
import { formatGroupedDigits } from '@/utils/formatGroupedDigits'

function digitCountBeforeCaret(formatted: string, caret: number): number {
  const end = Math.max(0, Math.min(caret, formatted.length))
  let n = 0
  for (let i = 0; i < end; i++) {
    if (/\d/.test(formatted[i]!)) n++
  }
  return n
}

function caretFromDigitCount(formatted: string, digitCount: number): number {
  if (digitCount <= 0) return 0
  let seen = 0
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i]!)) {
      seen++
      if (seen === digitCount) return i + 1
    }
  }
  return formatted.length
}

export type NumericGroupedInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'size' | 'className'
> & {
  value: number
  onValueChange: (value: number) => void
  /** Classes for the bordered, auto-sizing wrapper. */
  className?: string
  /** Classes merged onto the inner input (typography, placeholder, caret color). */
  inputClassName?: string
}

/** Figma: padding 8px 16px 8px 8px; body-med 18/22 */
const mirrorClass =
  'invisible pointer-events-none whitespace-pre py-2 pl-2 pr-4 text-[18px] leading-[22px] tabular-nums col-start-1 row-start-1 font-medium'

const inputClass =
  'col-start-1 row-start-1 w-full min-w-[72px] min-h-[44px] bg-transparent py-2 pl-2 pr-4 text-[18px] leading-[22px] tabular-nums outline-none font-medium [caret-color:#3D06D7]'

/**
 * Numeric input: digits only, space-separated groups of 3 from the right, min width 72px then grows with content.
 */
export function NumericGroupedInput({
  value,
  onValueChange,
  className,
  inputClassName,
  onFocus,
  onBlur,
  disabled,
  ...rest
}: NumericGroupedInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const pendingDigitCaret = useRef<number | null>(null)

  const digitSource = value === 0 ? '' : String(value)
  const formatted = formatGroupedDigits(digitSource)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const el = e.target
      const caret = el.selectionStart ?? 0
      pendingDigitCaret.current = digitCountBeforeCaret(el.value, caret)

      const nextDigits = el.value.replace(/\D/g, '')
      if (nextDigits === '') {
        onValueChange(0)
        return
      }
      const n = Number(nextDigits)
      if (!Number.isFinite(n)) return
      onValueChange(n)
    },
    [onValueChange],
  )

  useLayoutEffect(() => {
    const el = inputRef.current
    const pending = pendingDigitCaret.current
    if (el === null || pending === null) return

    const nextDigitSource = value === 0 ? '' : String(value)
    const nextFormatted = formatGroupedDigits(nextDigitSource)
    const pos = caretFromDigitCount(nextFormatted, pending)
    el.setSelectionRange(pos, pos)
    pendingDigitCaret.current = null
  }, [value])

  const showMirror = formatted.length > 0 ? formatted : '\u00a0'

  return (
    <div
      className={`box-border inline-grid min-h-[44px] min-w-[72px] max-w-full items-center rounded-[6px] border border-solid border-[#CFCADF] bg-white transition-colors focus-within:border-[1.5px] focus-within:border-[#906FEE] ${className ?? ''}`}
    >
      <span className={mirrorClass} aria-hidden>
        {showMirror}
      </span>
      <input
        ref={inputRef}
        {...rest}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        disabled={disabled}
        className={[inputClass, inputClassName].filter(Boolean).join(' ')}
        value={formatted}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </div>
  )
}
