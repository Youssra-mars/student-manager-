"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function BudgetManager({ budgets }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Overview</CardTitle>
        <CardDescription>Track your budget limits and spending</CardDescription>
      </CardHeader>
      <CardContent>
        {!budgets || budgets.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p>No budgets set yet. Create one to track your spending!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {budgets.map((budget: any) => {
              const percentage = (budget.spent / budget.limit) * 100
              const isOverBudget = percentage > 100
              return (
                <div key={budget.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium capitalize">{budget.category}</p>
                    <p
                      className={
                        isOverBudget ? "text-red-600 dark:text-red-400 font-bold" : "text-slate-600 dark:text-slate-400"
                      }
                    >
                      ${budget.spent.toLocaleString()} / ${budget.limit.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${isOverBudget ? "bg-red-500" : percentage > 75 ? "bg-yellow-500" : "bg-green-500"}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  {isOverBudget && (
                    <div className="flex gap-2 p-2 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded text-sm">
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                      <span className="text-red-700 dark:text-red-200">
                        Over budget by ${(budget.spent - budget.limit).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
