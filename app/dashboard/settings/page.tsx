
'use client'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

const SettingPage = () => {
  const { theme, setTheme } = useTheme()

  const themes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ]

  return (
    <div className='w-full p-6'>
      <div className='max-w-full'>
        <div className='space-y-6'>


          <div className='flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-semibold'>Appearance</h2>
              <p className='text-sm text-muted-foreground'>Choose your theme preference</p>
            </div>

            <div className='flex gap-2'>
              {themes.map((themeOption) => {
                const Icon = themeOption.icon
                const isActive = theme === themeOption.value

                return (
                  <button
                    key={themeOption.value}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-all hover:border-primary ${isActive ? 'border-primary bg-primary/5' : 'border-border/40'
                      }`}
                    onClick={() => setTheme(themeOption.value)}
                  >
                    <Icon className={`size-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                      {themeOption.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingPage
