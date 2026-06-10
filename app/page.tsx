
   'use client';

   import { useState } from 'react';
   import { saveUser } from './action';

   export default function Home() {
     const [username, setUsername] = useState('');
     const [password, setPassword] = useState('');
     const [status, setStatus] = useState('');

     const handleSubmit = async (e: React.FormEvent) => {
       e.preventDefault();
       setStatus('Saving...');

       const formData = new FormData();
       formData.append('username', username);
       formData.append('password', password);

       const result = await saveUser(formData);

       if (result.success) {
         setStatus(result.message);
         // This clears the input fields so you can type again!
         setUsername('');
         setPassword('');
       } else {
         setStatus(result.message);
       }
     };

     return (
       <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
         <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
           <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">User Login Registration</h2>
           <form onSubmit={handleSubmit} className="space-y-4">
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Username</label>
               <input
                 type="text"
                 value={username}
                 onChange={(e) => setUsername(e.target.value)}
                 className="w-full p-3 border border-gray-300 rounded-lg text-black outline-none focus:ring-2 focus:ring-blue-500"
                 required
               />
             </div>
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
               <input
                 type="password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full p-3 border border-gray-300 rounded-lg text-black outline-none focus:ring-2 focus:ring-blue-500"
                 required
               />
             </div>
             <button type="submit" className="w-full bg-blue-600 text-white font-bold p-3 rounded-lg hover:bg-blue-700 transition">
               Submit
             </button>
           </form>
           {status && <p className="mt-4 text-center font-medium text-gray-700">{status}</p>}
         </div>
       </main>
     );
   }