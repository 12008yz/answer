import { Link } from 'react-router-dom'
import { NumericGroupedInput } from '@/components/NumericGroupedInput'
import { useStore } from '@/store'

export default function Settings() {
  const minimumAgeInMonths = useStore((state) => state.minimumAgeInMonths)
  const setMinimumAgeInMonths = useStore((state) => state.setMinimumAgeInMonths)

  return (
    <div className="flex flex-col gap-4 font-sans">
      <Link to="/" className="text-[#906FEE] hover:underline text-sm">
        &larr; Back
      </Link>

      <h1 className="text-xl font-bold text-gray-700">Settings</h1>

      <div>
        <label htmlFor="min-age-input" className="mb-1 block text-sm font-bold tracking-wide text-gray-700">
          MINIMUM AGE
        </label>
        <div className="flex items-center gap-3">
          <NumericGroupedInput
            id="min-age-input"
            value={minimumAgeInMonths}
            onValueChange={setMinimumAgeInMonths}
            placeholder="0"
            inputClassName="text-[#1E0E4C] placeholder:text-[#1E0E4C] placeholder:opacity-30"
          />
          <span className="text-[18px] font-normal leading-[22px] text-[#1E0E4C]">months</span>
        </div>
      </div>
    </div>
  )
}
