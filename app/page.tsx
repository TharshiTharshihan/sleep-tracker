/* eslint-disable @next/next/no-img-element */
//import Image from "next/image";
import Guest from '@/components/Guest';
import { currentUser } from '@clerk/nextjs/server';
import AddNewRecord from '@/components/AddNewRecord';
import { db } from '@/lib/db';


export default async function Home() {

  const user = await currentUser()

  if(!user){
    return <Guest/>
  }

  const records = await db.record.findMany({
    where: { userId: user.id },
    orderBy: { date: 'desc' },
  });
  
  return (
     <main className='bg-gray-100 text-gray-800 font-sans min-h-screen'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {/* Left Column */}
        <div className='space-y-6'>
          <div className='bg-white p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-center sm:items-start gap-6'>
            {/* User Image */}
            <img
              src={user.imageUrl}
              alt={`${user.firstName}&#39;s profile`}
              className='w-24 h-24 rounded-full border border-gray-300 shadow-md'
            />

            {/* User Details */}
            <div className='flex-1'>
              <h2 className='text-2xl md:text-3xl font-bold text-purple-600 mb-2'>
                Welcome Back, {user.firstName} 👋
              </h2>
              <p className='text-gray-600 mb-4'>
                Here&#39;s a quick overview of your recent sleep activity. Stay
                on top of your data insights and manage your tasks efficiently!
              </p>
              <div className='space-y-2'>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-800'>Joined:</span>{' '}
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
                <p className='text-gray-600'>
                  <span className='font-semibold text-gray-800'>
                    Last Active:
                  </span>{' '}
                  {user.lastActiveAt
                    ? new Date(user.lastActiveAt).toLocaleString()
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>
          {/* Placeholder for AddSleepRecord */}
          <AddNewRecord /> 
        </div>

        {/* Right Column */}
        <div className='space-y-6'>
          <section className='overflow-hidden rounded-lg bg-white shadow-lg'>
            <header className='flex items-center justify-between gap-4 border-b border-gray-100 px-6 py-5'>
              <div className='flex items-center gap-3'>
                <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 text-white shadow-md'>
                  <svg
                    aria-hidden='true'
                    className='h-6 w-6'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth='1.8'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='m17.5 4 .5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5Z'
                    />
                  </svg>
                </div>
                <div>
                  <p className='text-xs font-semibold uppercase tracking-wider text-purple-600'>
                    Your journal
                  </p>
                  <h2 className='text-xl font-bold text-gray-800'>
                    Sleep History
                  </h2>
                  <p className='mt-0.5 text-sm text-gray-500'>
                    A little more insight into your nights.
                  </p>
                </div>
              </div>
              <span className='shrink-0 rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-purple-700'>
                {records.length} {records.length === 1 ? 'record' : 'records'}
              </span>
            </header>

            {records.length === 0 ? (
              <div className='flex flex-col items-center px-6 py-12 text-center'>
                <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-500'>
                  <svg
                    aria-hidden='true'
                    className='h-7 w-7'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth='1.8'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z'
                    />
                  </svg>
                </div>
                <h3 className='text-base font-semibold text-gray-800'>
                  Your sleep story starts here
                </h3>
                <p className='mt-1 max-w-xs text-sm leading-6 text-gray-500'>
                  Add your first sleep record and your recent nights will show
                  up here.
                </p>
              </div>
            ) : (
              <ul className='divide-y divide-gray-100 px-6'>
                {records.map((record) => (
                  <li
                    key={record.id}
                    className='flex items-center justify-between gap-4 py-4'
                  >
                    <div className='flex min-w-0 items-center gap-3'>
                      <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600'>
                        <svg
                          aria-hidden='true'
                          className='h-5 w-5'
                          fill='none'
                          viewBox='0 0 24 24'
                          stroke='currentColor'
                          strokeWidth='1.8'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            d='M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z'
                          />
                        </svg>
                      </div>
                      <div className='min-w-0'>
                        <p className='truncate font-semibold text-gray-800'>
                          {record.date.toLocaleDateString(undefined, {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            timeZone: 'UTC',
                          })}
                        </p>
                        <span className='mt-1 inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700'>
                          <span className='h-1.5 w-1.5 rounded-full bg-pink-500' />
                          {record.text}
                        </span>
                      </div>
                    </div>
                    <div className='shrink-0 text-right'>
                      <p className='text-xl font-bold leading-tight text-gray-800'>
                        {record.amount}
                      </p>
                      <p className='text-xs font-medium text-gray-500'>
                        {record.amount === 1 ? 'hour' : 'hours'}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
