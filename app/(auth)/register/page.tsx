import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-600 text-white px-6 py-3 inline-block font-bold text-xl mb-4">
            Studify
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Study Planner</h1>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}