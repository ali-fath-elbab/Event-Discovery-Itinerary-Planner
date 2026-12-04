import { useRef } from 'react'
import coverImage from '../../../../phase-2-archive/assets/IMAGES/Sherine AbdelWahab.jpg'
import avatarImage from '../../../../phase-2-archive/assets/IMAGES/Ar3a.jpg'
import { defaultProfile } from '../../data/profile.js'
import useProfileImage from './useProfileImage.js'

export default function ProfileHero({ profile, stats = {} }) {
  const coverInput = useRef(null)
  const avatarInput = useRef(null)
  const { preview: cover, selectImage: selectCover, error: coverError } = useProfileImage('cover', coverImage, profile.id)
  const { preview: avatar, selectImage: selectAvatar, error: avatarError } = useProfileImage('avatar', avatarImage, profile.id)

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="relative h-48 w-full overflow-hidden bg-cover bg-center sm:h-64"
            style={{ backgroundImage: 'url(' + cover + ')' }}>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

            <div className="absolute right-4 top-4 flex items-center gap-2">

                <button type="button" onClick={() => coverInput.current.click()}
                    className="flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-900 backdrop-blur-md transition-colors hover:bg-white">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">photo_camera</span>
                    <span>Edit Cover</span>
                </button>

            </div>

        </div>

        <div className="px-6 pb-8 pt-4 sm:px-8">

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

                <div className="flex min-w-0 flex-col items-start gap-5 sm:flex-row">

                    <div className="group relative z-10 -mt-20 shrink-0 sm:-mt-32">

                        <div
                            className="h-28 w-28 overflow-hidden rounded-2xl bg-slate-200 shadow-md ring-4 ring-white sm:h-36 sm:w-36">
                            <img src={avatar} alt="Sherine Abdel Wahab portrait"
                                className="h-full w-full object-cover" />
                        </div>

                        <button type="button" onClick={() => avatarInput.current.click()} title="Update Profile Picture"
                            className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-md transition-transform hover:scale-105">
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                        </button>

                    </div>

                    <div className="min-w-0 space-y-1.5 pb-1 wrap-anywhere">

                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                                {profile.fullName === defaultProfile.fullName ? "Sherine AbdelWahab" : profile.fullName}
                            </h1>

                            <span
                                className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">workspace_premium</span>
                                VIP Platinum Tier
                            </span>
                        </div>

                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                            <span>{profile.email}</span>
                            <span className="h-1 w-1 rounded-full bg-slate-400"></span>
                            <span>Member since March 2024</span>
                        </p>

                    </div>

                </div>

                <div
                    className="grid w-full grid-cols-3 gap-3 rounded-2xl bg-slate-100 p-2 sm:p-2.5 lg:w-auto lg:self-end">

                    <div className="rounded-xl bg-white px-3 py-2 text-center shadow-sm sm:px-4">
                        <span className="block text-xl font-extrabold text-slate-900 sm:text-2xl">
                            {stats.attended ?? 0}
                        </span>
                        <span className="block text-xs text-slate-500">
                            Events Attended
                        </span>
                    </div>

                    <div className="rounded-xl bg-white px-3 py-2 text-center shadow-sm sm:px-4">
                        <span className="block text-xl font-extrabold text-slate-900 sm:text-2xl">
                            {stats.saved ?? 0}
                        </span>
                        <span className="block text-xs text-slate-500">
                            Saved Watchlist
                        </span>
                    </div>

                    <div className="rounded-xl bg-white px-3 py-2 text-center shadow-sm sm:px-4">
                        <span className="block text-xl font-extrabold text-amber-600 sm:text-2xl">
                            {stats.tickets ?? 0}
                        </span>
                        <span className="block text-xs text-slate-500">
                            Active Tickets
                        </span>
                    </div>

                </div>

            </div>

        </div>

        {(coverError || avatarError) && (
          <div role="alert" className="space-y-1 px-6 pb-4 text-sm text-red-700 sm:px-8">
            {coverError && <p>{coverError}</p>}
            {avatarError && <p>{avatarError}</p>}
          </div>
        )}
        <input ref={coverInput} type="file" accept="image/*" hidden onChange={selectCover} />
        <input ref={avatarInput} type="file" accept="image/*" hidden onChange={selectAvatar} />
    </section>
  )
}
