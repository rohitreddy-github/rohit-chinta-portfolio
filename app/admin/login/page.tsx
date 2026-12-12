import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { Monogram } from '@/components/ui/Monogram';
import { LoginForm } from './LoginForm';

export default async function LoginPage() {
  if (await isAuthenticated()) redirect('/admin');
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="term w-full max-w-sm">
        <div className="term-bar">
          <Monogram size={16} />
          <span>rohit@srm-ap: /admin/login</span>
        </div>
        <div className="term-body">
          <p className="mb-4 font-mono text-sm">
            <span className="prompt">$</span> sudo -u owner rnrc-admin
          </p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
