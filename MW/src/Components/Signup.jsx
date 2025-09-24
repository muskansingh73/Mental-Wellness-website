// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { PhotoIcon } from '@heroicons/react/24/solid';

// export default function Signup() {
//     const [formData, setFormData] = useState({
//         username: '',
//         password: '',
//         name: '',
//         email: '',
//         gender: '',
//         bio: '',
//         age: ''
//     });

//     const [profilePicture, setProfilePicture] = useState(null);
//     const [error, setError] = useState('');
//     const [missingDetailsError, setMissingDetailsError] = useState('');
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({
//             ...formData,
//             [name]: value
//         });
//     };

//     const handleFileChange = (e) => {
//         setProfilePicture(e.target.files[0]);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         // Check if all required fields are filled
//         const requiredFields = ['username', 'password', 'name', 'email', 'gender', 'age'];
//         const missingFields = requiredFields.filter(field => !formData[field]);

//         if (missingFields.length > 0) {
//             setMissingDetailsError('Please fill in all required fields.');
//             return;
//         }

//         try {
//             const formDataWithFile = new FormData();
//             for (const key in formData) {
//                 formDataWithFile.append(key, formData[key]);
//             }
//             if (profilePicture) {
//                 formDataWithFile.append('profilePicture', profilePicture);
//             }

//             const response = await fetch('http://localhost:8000/signup', {
//                 method: 'POST',
//                 body: formDataWithFile,
//             });

//             if (response.status === 409) {
//                 const data = await response.json();
//                 setError(data.msg);
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error('Network response was not ok');
//             }

//             const data = await response.json();
//             console.log('Signup successful:', data);
//             navigate('/login');
//         } catch (error) {
//             console.error('Error signing up:', error);
//         }
//     };

//     const handleCancel = () => {
//         setFormData({
//             username: '',
//             password: '',
//             name: '',
//             email: '',
//             gender: '',
//             bio: '',
//             age: ''
//         });
//         setProfilePicture(null);
//         setError('');
//         setMissingDetailsError('');
//     };

//     const closeModal = () => {
//         setError('');
//         setMissingDetailsError('');
//     };

//     return (
//         <div>
//             <div className="px-4 sm:px-6 lg:px-8 pt-20 bg-gradient-to-r from-zinc-50 to-red-100">
//                 {(error || missingDetailsError) && (
//                     <div className="fixed inset-0 flex items-center justify-center z-50">
//                         <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
//                         <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
//                             <div className="bg-red-100 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//                                 <div className="sm:flex sm:items-start">
//                                     <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-200 sm:mx-0 sm:h-10 sm:w-10">
//                                         <svg className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
//                                             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8V7a1 1 0 112 0v3a1 1 0 01-2 0zm0 4a1 1 0 112 0 1 1 0 01-2 0z" clipRule="evenodd" />
//                                         </svg>
//                                     </div>
//                                     <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
//                                         <h3 className="text-lg leading-6 font-medium text-gray-900">Error</h3>
//                                         <div className="mt-2">
//                                             <p className="text-sm text-gray-500">{error || missingDetailsError}</p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                             <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
//                                 <button onClick={closeModal} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm">
//                                     Close
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//                 <form onSubmit={handleSubmit} className='max-w-3xl mx-auto'>
//                     <div className="space-y-12">
//                         <div className="border-b border-gray-900/10 pb-12">
//                             <h2 className="text-2xl font-bold leading-7 text-gray-900 text-center mb-8">Signup</h2> {/* Center align and increase font size */}

//                             <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 col-span-full">
//                                 <div className="col-span-full">
//                                     <label htmlFor="profilePicture" className="block text-sm font-medium leading-6 text-gray-900">Profile Picture</label>
//                                     <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
//                                         <div className="text-center">
//                                             <PhotoIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
//                                             <div className="mt-4 flex text-sm leading-6 text-gray-600">
//                                                 <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
//                                                     <span>Upload a file</span>
//                                                     <input id="file-upload" name="profilePicture" type="file" onChange={handleFileChange} className="sr-only" />
//                                                 </label>
//                                                 <p className="pl-1">or drag and drop</p>
//                                             </div>
//                                             <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sm:col-span-4">
//                                     <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Username <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
//                                             <input
//                                                 type="text"
//                                                 name="username"
//                                                 id="username"
//                                                 autoComplete="username"
//                                                 value={formData.username}
//                                                 onChange={handleChange}
//                                                 className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
//                                                 placeholder="janesmith"
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="sm:col-span-4">
//                                     <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Password <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
//                                             <input
//                                                 type="password"
//                                                 name="password"
//                                                 id="password"
//                                                 autoComplete="current-password"
//                                                 value={formData.password}
//                                                 onChange={handleChange}
//                                                 className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="col-span-full">
//                                     <label htmlFor="bio" className="block text-sm font-medium leading-6 text-gray-900">
//                                         About
//                                     </label>
//                                     <div className="mt-2">
//                                         <textarea
//                                             id="bio"
//                                             name="bio"
//                                             rows={3}
//                                             value={formData.bio}
//                                             onChange={handleChange}
//                                             className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                         />
//                                     </div>
//                                     <p className="mt-3 text-sm leading-6 text-gray-600">Write a few sentences about yourself.</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="border-b border-gray-900/10 pb-12">
//                             <h2 className="text-base font-semibold leading-7 text-gray-900">Personal Information</h2>
//                             <p className="mt-1 text-sm leading-6 text-gray-600">Use a permanent address where you can receive mail.</p>

//                             <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//                                 <div className="sm:col-span-3">
//                                     <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Name <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <input
//                                             type="text"
//                                             name="name"
//                                             id="name"
//                                             autoComplete="given-name"
//                                             value={formData.name}
//                                             onChange={handleChange}
//                                             className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="sm:col-span-4">
//                                     <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Email address <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <input
//                                             id="email"
//                                             name="email"
//                                             type="email"
//                                             autoComplete="email"
//                                             value={formData.email}
//                                             onChange={handleChange}
//                                             className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="sm:col-span-3">
//                                     <label htmlFor="gender" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Gender <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <select
//                                             id="gender"
//                                             name="gender"
//                                             autoComplete="gender"
//                                             value={formData.gender}
//                                             onChange={handleChange}
//                                             className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
//                                         >
//                                             <option value="">Select Gender</option>
//                                             <option value="Male">Male</option>
//                                             <option value="Female">Female</option>
//                                             <option value="Non Binary">Non Binary</option>
//                                         </select>
//                                     </div>
//                                 </div>

//                                 <div className="sm:col-span-2 sm:col-start-1">
//                                     <label htmlFor="age" className="block text-sm font-medium leading-6 text-gray-900">
//                                         Age <span className="text-red-500">*</span>
//                                     </label>
//                                     <div className="mt-2">
//                                         <input
//                                             type="text"
//                                             name="age"
//                                             id="age"
//                                             autoComplete="age"
//                                             value={formData.age}
//                                             onChange={handleChange}
//                                             className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                         />
//                                     </div>
//                                 </div>

//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-12 flex items-center justify-center gap-x-6"> {/* Center align the buttons */}
//                         <button onClick={handleCancel} type="button" className="text-lg font-semibold leading-6 text-gray-900">
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             className="rounded-md bg-indigo-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
//                             Save
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }



// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { PhotoIcon } from '@heroicons/react/24/solid';

// export default function Signup() {
//     const [formData, setFormData] = useState({
//         username: '',
//         password: '',
//         name: '',
//         email: '',
//         gender: '',
//         bio: '',
//         age: ''
//     });

//     const [profilePicture, setProfilePicture] = useState(null);
//     const [error, setError] = useState('');
//     const [missingDetailsError, setMissingDetailsError] = useState('');
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({
//             ...formData,
//             [name]: value
//         });
//     };

//     const handleFileChange = (e) => {
//         setProfilePicture(e.target.files[0]);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const requiredFields = ['username', 'password', 'name', 'email', 'gender', 'age'];
//         const missingFields = requiredFields.filter(field => !formData[field]);

//         if (missingFields.length > 0) {
//             setMissingDetailsError('Please fill in all required fields.');
//             return;
//         }

//         try {
//             const formDataWithFile = new FormData();
//             for (const key in formData) {
//                 formDataWithFile.append(key, formData[key]);
//             }
//             if (profilePicture) {
//                 formDataWithFile.append('profilePicture', profilePicture);
//             }

//             const response = await fetch('http://localhost:3000/signup', {
//                 method: 'POST',
//                 body: formDataWithFile,
//             });

//             if (response.status === 409) {
//                 const data = await response.json();
//                 setError(data.msg);
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error('Network response was not ok');
//             }

//             const data = await response.json();
//             console.log('Signup successful:', data);
//             navigate('/login');
//         } catch (error) {
//             console.error('Error signing up:', error);
//         }
//     };

//     const handleCancel = () => {
//         setFormData({
//             username: '',
//             password: '',
//             name: '',
//             email: '',
//             gender: '',
//             bio: '',
//             age: ''
//         });
//         setProfilePicture(null);
//         setError('');
//         setMissingDetailsError('');
//     };

//     const closeModal = () => {
//         setError('');
//         setMissingDetailsError('');
//     };

//     return (
//         <div className="flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8">
//             {(error || missingDetailsError) && (
//                 <div className="fixed inset-0 flex items-center justify-center z-50">
//                     <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
//                     <div className="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
//                         <div className="bg-red-100 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//                             <div className="sm:flex sm:items-start">
//                                 <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-200 sm:mx-0 sm:h-10 sm:w-10">
//                                     <svg className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
//                                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8V7a1 1 0 112 0v3a1 1 0 01-2 0zm0 4a1 1 0 112 0 1 1 0 01-2 0z" clipRule="evenodd" />
//                                     </svg>
//                                 </div>
//                                 <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
//                                     <h3 className="text-lg leading-6 font-medium text-gray-900">Error</h3>
//                                     <div className="mt-2">
//                                         <p className="text-sm text-gray-500">{error || missingDetailsError}</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
//                             <button onClick={closeModal} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm">
//                                 Close
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//             <div className="w-screen mt-20">
//                 <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white rounded-lg overflow-hidden shadow-md" style={{ background: 'linear-gradient(to right, #D1D5DB, #E5E7EB, #F3F4F6)' }}>
//                     <div className="px-8 py-6">
//                         <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Signup</h2>
//                         <div className="space-y-12">
//                             <div className="border-b border-gray-900/10 pb-12">
//                                 <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 col-span-full">
//                                     <div className="col-span-full">
//                                         <label htmlFor="profilePicture" className="block text-sm font-medium leading-6 text-gray-900">Profile Picture</label>
//                                         <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
//                                             <div className="text-center">
//                                                 <PhotoIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
//                                                 <div className="mt-4 flex text-sm leading-6 text-gray-600">
//                                                     <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
//                                                         <span>Upload a file</span>
//                                                         <input id="file-upload" name="profilePicture" type="file" onChange={handleFileChange} className="sr-only" />
//                                                     </label>
//                                                     <p className="pl-1">or drag and drop</p>
//                                                 </div>
//                                                 <p className="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="sm:col-span-4">
//                                         <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Username <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
//                                                 <input
//                                                     type="text"
//                                                     name="username"
//                                                     id="username"
//                                                     autoComplete="username"
//                                                     value={formData.username}
//                                                     onChange={handleChange}
//                                                     className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
//                                                     placeholder="janesmith"
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sm:col-span-4">
//                                         <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Password <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
//                                                 <input
//                                                     type="password"
//                                                     name="password"
//                                                     id="password"
//                                                     autoComplete="current-password"
//                                                     value={formData.password}
//                                                     onChange={handleChange}
//                                                     className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="col-span-full">
//                                         <label htmlFor="bio" className="block text-sm font-medium leading-6 text-gray-900">
//                                             About
//                                         </label>
//                                         <div className="mt-2">
//                                             <textarea
//                                                 id="bio"
//                                                 name="bio"
//                                                 rows={3}
//                                                 value={formData.bio}
//                                                 onChange={handleChange}
//                                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                             />
//                                         </div>
//                                         <p className="mt-3 text-sm leading-6 text-gray-600">Write a few sentences about yourself.</p>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="border-b border-gray-900/10 pb-12">
//                                 <h2 className="text-base font-semibold leading-7 text-gray-900">Personal Information</h2>
//                                 <p className="mt-1 text-sm leading-6 text-gray-600">Use a permanent address where you can receive mail.</p>

//                                 <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//                                     <div className="sm:col-span-3">
//                                         <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Name <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <input
//                                                 type="text"
//                                                 name="name"
//                                                 id="name"
//                                                 autoComplete="given-name"
//                                                 value={formData.name}
//                                                 onChange={handleChange}
//                                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="sm:col-span-4">
//                                         <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Email address <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <input
//                                                 id="email"
//                                                 name="email"
//                                                 type="email"
//                                                 autoComplete="email"
//                                                 value={formData.email}
//                                                 onChange={handleChange}
//                                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="sm:col-span-3">
//                                         <label htmlFor="gender" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Gender <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <select
//                                                 id="gender"
//                                                 name="gender"
//                                                 autoComplete="gender"
//                                                 value={formData.gender}
//                                                 onChange={handleChange}
//                                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6"
//                                             >
//                                                 <option value="">Select Gender</option>
//                                                 <option value="Male">Male</option>
//                                                 <option value="Female">Female</option>
//                                                 <option value="Non Binary">Non Binary</option>
//                                             </select>
//                                         </div>
//                                     </div>

//                                     <div className="sm:col-span-2 sm:col-start-1">
//                                         <label htmlFor="age" className="block text-sm font-medium leading-6 text-gray-900">
//                                             Age <span className="text-red-500">*</span>
//                                         </label>
//                                         <div className="mt-2">
//                                             <input
//                                                 type="text"
//                                                 name="age"
//                                                 id="age"
//                                                 autoComplete="age"
//                                                 value={formData.age}
//                                                 onChange={handleChange}
//                                                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
//                                             />
//                                         </div>
//                                     </div>

//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-12 flex items-center justify-center gap-x-6 bg-white py-4"  style={{ background: 'linear-gradient(to right, #D1D5DB, #E5E7EB, #F3F4F6)' }}>
//                         <button onClick={handleCancel} type="button" className="text-lg font-semibold leading-6 text-gray-900">
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             className="rounded-md bg-indigo-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
//                             Save
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }



import signupImg from "../assets/images/signup.gif";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, message } from "antd";
import axios from "axios";

import avatar from "../assets/images/patient-avatar.png";
import { useState } from "react";
import FormItem from "antd/es/form/FormItem";

const Signup = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewURL, setPreviewURL] = useState("");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    photo: selectedFile,
    gender: "",
    role: "patient",
  });

  const[name,setName] = useState();
  const[email,setEmail] = useState();
  const[password,setPassword] = useState();


  const onfinishHandler = async (values) => {
    console.log(values);
    
    try {
      const res = await axios.post("http://localhost:8080/register", values);
      console.log("Response from Server:", res.data); // Log server respons
      // const res = await axios({
      //     method:"post",
      //     baseURL: "http://localhost:5173"
      // }, values)
      if (res.data.success) {
        message.success("Register Successfully!");
        navigate("/login");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Something Went Wrong");
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileInputchange = async (event) => {
    const file = event.target.files[0];
    console.log(file);
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    axios.post('',{name,email,password} ).then(result =>console.log(result)).catch(err=>console.log(err))
  };
  return (
    <section className="px-5 xl:px-0 py-20">
      <div className="max-w-[1170px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="hidden lg:block bg-primaryColor rounded-l-lg">
            <figure className="rounded-l-lg">
              <img src={signupImg} alt="" className="w-full rounded-l-lg" />
            </figure>
          </div>

          {/* Sign up form  */}
          <div className="rounded-l-lg lg:pl-16 py-10" >
            <h3 className="text-headingColor text-[22px] leading-9 font-bold mb-10">
              Create a <span className="text-primaryColor">account</span>
            </h3>
            <Form onSubmit={submitHandler} onFinish={onfinishHandler}>
              <div className="mb-5">
                <FormItem
                // type="text"
                // placeholder="Full Name"
                // name="name"
                // value={formData.name}
                // onChange={handleInputChange}
               
                // className="w-full py-4 border-b border-solid  border-[#006ff61] focus:outline-none focus:border-b-primaryColor text-[22px] leading-7 text-headingColor placeholder:text-textColor rounded-md cursor-pointer"
                // required
                >
                <Input 
                  type="text"
                  placeholder="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                 
                  className="w-full py-4 border-b border-solid  border-[#006ff61] focus:outline-none focus:border-b-primaryColor text-[22px] leading-7 text-headingColor placeholder:text-textColor rounded-md cursor-pointer"
                  required
                />
                </FormItem>
                
              </div>
              <div className="mb-5">
                <FormItem>
                <Input
                  type="email"
                  placeholder="Enter Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full py-4 border-b border-solid  border-[#006ff61] focus:outline-none focus:border-b-primaryColor text-[22px] leading-7 text-headingColor placeholder:text-textColor rounded-md cursor-pointer"
                  required
                />
                </FormItem>
                
              </div>
              <div className="mb-5">
                <FormItem>
                <Input
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full py-4 border-b border-solid  border-[#006ff61] focus:outline-none focus:border-b-primaryColor text-[22px] leading-7 text-headingColor placeholder:text-textColor rounded-md cursor-pointer"
                  required
                />

                </FormItem>
                
              </div>
              <div className="mb-5 flex items-center justify-between">
                <label
                  htmlFor=""
                  className="text-headingColor font-bold text-[16px] leading-7"
                >
                  Are you a:
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="text-textColor font-semibold text-[15px] leading-7 px-4 py-3 focus:outline-none"
                  >
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                  </select>
                </label>
                <label
                  htmlFor=""
                  className="text-headingColor font-bold text-[16px] leading-7"
                >
                  Gender:
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="text-textColor font-semibold text-[15px] leading-7 px-4 py-3 focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>
              <div className="mb-5 flex items-center gap-3">
                <figure className="w-[60px] h-[60px] rounded-full border-2 border-solid border-primaryColor flex items-center justify-center">
                  <img src={avatar} alt="" className="w-full rounded-full" />
                </figure>

                <div className="relative w-[130px] h-[50px]">
                  <input
                    type="file"
                    name="photo"
                    onChange={handleFileInputchange}
                    id="customFile"
                    accept=".jpg, .png"
                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer "
                  />
                  <label
                    htmlFor="customFile"
                    className="absolute top-0 left-0 w-full h-full flex items-center cursor-pointer px-[0.75rem] py-[0.375rem] text-[15px] leading-6 overflow-hidden bg-[#0066ff46] text-headingColor font-semibold rounded-lg truncate "
                  >
                    Upload Photo
                  </label>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="submit"
                  className="w-full bg-black text-white text-[18px] leading-[30px] rounded-lg py-3"
                >
                  Signup
                </button>
              </div>
            </Form>
            <p className="mt-5 text-textColor text-center">
              Already have an account?
              <Link to="/login" className="text-primaryColor font-medium ">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;

// import React from "react";
// // import "../styles/RegiserStyles.css";
// import { Form, Input, message } from "antd";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// const Signup = () => {
//   const navigate = useNavigate();

//   //form handler
//   const onfinishHandler = async (values) => {
//     try {
//       const res = await axios.post("/api/v1/user/register", values);
//       if (res.data.success) {
//         message.success("Register Successfully!");
//         navigate("/login");
//       } else {
//         message.error(res.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       message.error("Something Went Wrong");
//     }
//   };
//   return (
//     <>
//       <div className="form-container ">
//         <Form
//           layout="vertical"
//           onFinish={onfinishHandler}
//           className="register-form"
//         >
//           <h3 className="text-center">Register From</h3>
//           <Form.Item label="Name" name="name">
//             <Input type="text" required />
//           </Form.Item>
//           <Form.Item label="Email" name="email">
//             <Input type="email" required />
//           </Form.Item>
//           <Form.Item label="Password" name="password">
//             <Input type="password" required />
//           </Form.Item>
//           <Link to="/login" className="m-2">
//             Already user login here
//           </Link>
//           <button className="btn btn-primary" type="submit">
//             Register
//           </button>
//         </Form>
//       </div>
//     </>
//   );
// };

// export default Signup;
