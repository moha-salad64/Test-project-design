import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'

export default function DashboardPage() {
  const transections = [
    {
      Date: new Date().toLocaleString(),
      amount: 2500,
      transectionID: "01",

    },
     {
      Date: new Date().toLocaleString(),
      amount: 600,
      transectionID: "02",

    },
     {
      Date: new Date().toLocaleString(),
      amount: 640,
      transectionID: "03",

    },
    {
      Date: new Date().toLocaleString(),
      amount: 300,
      transectionID: "04",

    },
    {
      Date: new Date().toLocaleString(),
      amount: 3000,
      transectionID: "05",

    },
  ]


  const payments = [
    {
      transectionID: "01",
      Sender: "+252 615450660",
      Reciever: "+252 612090990"

    },
    {
      transectionID: "02",
      Sender: "+252 617235024",
      Reciever: "+252 61 8642215"

    },
     {
      transectionID: "03",
      Sender: "+252 613755570",
      Reciever: "+252 614504770"

    },
    {
      transectionID: "04",
      Sender: "+252 619043820",
      Reciever: "+252 610232656"

    },
    {
      transectionID: "05",
      Sender: "+252 616505589",
      Reciever: "+252 612701070"

    },
  ]

  return (
    <div className='p-4'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-blue-600">On Boarding Customer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='flex gap-2'>
              <p className='font-bold text-2xl'>355</p>
              <span className='font-medium pt-2 text-green-600'>1.07% of Users</span>
            </div>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-yellow-500">Pending Verification</CardTitle>
          </CardHeader>
          <CardContent>
              <p className='font-bold text-2xl'>355</p>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-green-600">New Registrations</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>1047</p>
              <span className='font-medium pt-2 text-gray-950'>(last 7 days)</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-700">Number of Normal Users</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>540</p>
              <span className='font-medium text-xl pt-1 text-gray-950'>Users</span>
            </div>
          </CardContent>
        </Card>

                <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-yellow-400">Number of Merchant Users</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>200</p>
              <span className='font-medium text-xl pt-1 text-gray-950'>Users</span>
            </div>
          </CardContent>
        </Card>

               <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-green-500">Number of Agent Users</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>300</p>
              <span className='font-medium text-xl pt-1 text-gray-950'>Users</span>
            </div>
          </CardContent>
        </Card>
        
         <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-red-600">Open Disputes</CardTitle>
          </CardHeader>
          <CardContent>
              <p className='font-bold text-2xl'>0</p>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-sky-600">Active Support Tickets</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>0</p>
              <span className='font-semibold pt-2 text-red-600'>(Pending)</span>
            </div>
          </CardContent>
        </Card>

          <Card className=''>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-sky-500">Online Users</CardTitle>
          </CardHeader>
          <CardContent>
              <div className='flex gap-2'>
              <p className='font-bold text-2xl'>650</p>
              <span className='font-semibold pt-2 text-blue-600'>(Online)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6'>
        <Card className='p-6'>
         <h2 className="text-xl font-bold text-gray-800">Recent Disputed Transactions</h2>
         <Table className="w-full">
          <TableHeader>
            <TableRow className="font-bold text-xl p-2">
              <TableHead >Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Transections ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
           {transections.map((transection) =>(
            <TableRow key={transection} className="p-6 text-lg">
              <TableCell className='font-semibold'>{transection.Date}</TableCell>
              <TableCell className='font-semibold'>{transection.amount}</TableCell>
              <TableCell className='font-semibold'>{transection.transectionID}</TableCell>
            </TableRow>
           ))}
          </TableBody>
         </Table>

        </Card>

         <Card className='p-6'>
         <h2 className="text-xl font-bold text-gray-800">Latest Payment Events to be Reviewed</h2>
         <Table className="w-full">
           <TableHeader>
            <TableRow className='font-bold text-xl p-2'>
              <TableCell>Transection ID</TableCell>
              <TableCell>Sender</TableCell>
              <TableCell>Receiver</TableCell>
            </TableRow>
           </TableHeader>
           <TableBody>
            {payments.map((payment) =>(
              <TableRow key={payment} className="p-6 text-lg">
                <TableCell className='font-semibold'>{payment.transectionID}</TableCell>
                <TableCell className='font-semibold'>{payment.Sender}</TableCell>
                <TableCell className='font-semibold'>{payment.Reciever}</TableCell>
              </TableRow>
            ))}
           </TableBody>
         </Table>
        </Card>

      </div>
    </div>
  )
}
