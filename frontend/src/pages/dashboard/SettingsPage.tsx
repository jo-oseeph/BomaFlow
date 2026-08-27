import { useAuth } from '../../context/AuthContext'

export default function SettingsPage() {
  const { user, role } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Review your BomaFlow account settings.
        </p>
      </div>

      <section className="max-w-2xl rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Account
        </h2>

        <dl className="mt-4 space-y-4">
          <div>
            <dt className="text-sm font-medium text-slate-500">
              Email
            </dt>
            <dd className="mt-1 text-slate-900">
              {user?.email ?? 'Not available'}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-slate-500">
              Role
            </dt>
            <dd className="mt-1 capitalize text-slate-900">
              {role ?? 'Not assigned'}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}