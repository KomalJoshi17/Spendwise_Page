import { useState } from 'react'

const spendingData = {
  all: {
    label: 'Total spending',
    amount: '₹42,850',
    change: '+4.2%',
    chart: [35, 50, 42, 68, 54, 82, 62],
    categories: [
      { name: 'Food', amount: '₹8,420', percentage: '20%' },
      { name: 'Travel', amount: '₹5,200', percentage: '12%' },
      { name: 'Bills', amount: '₹12,400', percentage: '29%' },
      { name: 'Shopping', amount: '₹6,830', percentage: '16%' },
    ],
  },

  food: {
    label: 'Food spending',
    amount: '₹8,420',
    change: '+2.8%',
    chart: [30, 55, 45, 70, 40, 60, 48],
    categories: [
      { name: 'Restaurants', amount: '₹4,250', percentage: '51%' },
      { name: 'Groceries', amount: '₹2,970', percentage: '35%' },
      { name: 'Coffee', amount: '₹1,200', percentage: '14%' },
    ],
  },

  travel: {
    label: 'Travel spending',
    amount: '₹5,200',
    change: '-8.4%',
    chart: [70, 35, 55, 30, 65, 45, 25],
    categories: [
      { name: 'Cab', amount: '₹2,400', percentage: '46%' },
      { name: 'Metro', amount: '₹1,600', percentage: '31%' },
      { name: 'Fuel', amount: '₹1,200', percentage: '23%' },
    ],
  },

  bills: {
    label: 'Bills & utilities',
    amount: '₹12,400',
    change: '+1.5%',
    chart: [85, 80, 75, 90, 82, 88, 78],
    categories: [
      { name: 'Electricity', amount: '₹3,200', percentage: '26%' },
      { name: 'Internet', amount: '₹1,200', percentage: '10%' },
      { name: 'Rent', amount: '₹8,000', percentage: '64%' },
    ],
  },
}

function DashboardPreview() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const currentData = spendingData[selectedCategory]

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-[0_24px_80px_rgba(23,26,24,0.10)] sm:p-6">

      {/* Dashboard header */}
      <div className="flex items-start justify-between gap-4">

        <div>
          <p className="text-sm text-gray-500">
            {currentData.label}
          </p>

          <p className="mt-1 text-3xl font-semibold tracking-tight text-[#171a18] sm:text-4xl">
            {currentData.amount}
          </p>

          <p className="mt-2 text-xs text-gray-400">
            Illustrative data
          </p>
        </div>

        <div className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {currentData.change}
        </div>

      </div>

      {/* Category selector */}
      <div className="mt-7 flex flex-wrap gap-2">
        {Object.keys(spendingData).map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
              selectedCategory === category
                ? 'bg-[#171a18] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Spending chart */}
      <div className="mt-8">

        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-700">
            Spending overview
          </p>

          <p className="text-xs text-gray-400">
            Last 7 days
          </p>
        </div>

        {/* Chart */}
        <div className="mt-5 flex h-36 items-end gap-2 sm:h-40 sm:gap-3">

          {currentData.chart.map((height, index) => (
            <div
              key={index}
              className="flex h-full flex-1 items-end"
            >
              <div
                className={`w-full rounded-t-lg transition-all duration-500 ${
                  index === 5
                    ? 'bg-emerald-500'
                    : 'bg-emerald-100'
                }`}
                style={{
                  height: `${height}%`,
                }}
              />
            </div>
          ))}

        </div>

      </div>

      {/* Category details */}
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

        {currentData.categories.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl bg-gray-50 p-4 transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-3">

              <div>
                <p className="text-xs text-gray-500">
                  {item.name}
                </p>

                <p className="mt-1 text-lg font-semibold text-[#171a18]">
                  {item.amount}
                </p>
              </div>

              <p className="text-xs font-medium text-gray-400">
                {item.percentage}
              </p>

            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default DashboardPreview