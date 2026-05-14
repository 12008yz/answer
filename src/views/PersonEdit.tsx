import { Link, useParams } from 'react-router-dom'
import { NumericGroupedInput } from '@/components/NumericGroupedInput'
import { PersonAvatar } from '@/components/PersonAvatar'
import { useStore } from '@/store'

export default function PersonEdit() {
  const { id } = useParams<{ id: string }>()
  const person = useStore((state) => state.people.find((p) => p.id === Number(id)))
  const updatePersonAge = useStore((state) => state.updatePersonAge)

  if (!person) {
    return (
      <div>
        <p className="text-gray-600">Person not found</p>
        <Link to="/" className="text-[#906FEE] hover:underline text-sm">
          Back to list
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 font-sans">
      <Link to="/" className="text-[#906FEE] hover:underline text-sm">
        &larr; Back
      </Link>

      {/* Figma: row gap 16px; photo 80px + ring 88px on focus */}
      <div className="group flex items-center gap-4">
        <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border border-transparent transition-colors group-focus-within:border-[#3D06D7]">
          <PersonAvatar
            name={person.name}
            size="xl"
            className="border-0 bg-[#D9D9D9] font-medium text-[#1E0E4C]"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <label
            htmlFor="hours-input"
            className="font-koulen text-[16px] leading-[15px] tracking-[0.02em] text-[#1E0E4C] uppercase transition-colors group-focus-within:text-[#3D06D7]"
          >
            {person.name.toUpperCase()} IS
          </label>
          {/* Figma: input row gap 12px */}
          <div className="flex items-center gap-3">
            <NumericGroupedInput
              id="hours-input"
              value={person.ageInHours}
              onValueChange={(v) => updatePersonAge(person.id, v)}
              placeholder="7"
              inputClassName="text-[#1E0E4C] placeholder:text-[#1E0E4C] placeholder:opacity-30"
            />
            <span className="text-[18px] font-normal leading-[22px] text-[#1E0E4C]">hours old</span>
          </div>
        </div>
      </div>
    </div>
  )
}
