"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Target } from "lucide-react"

export default function SavingsGoals({ goals }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          Savings Goals
        </CardTitle>
        <CardDescription>Track your progress towards savings goals</CardDescription>
      </CardHeader>
      <CardContent>
        {!goals || goals.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <p>No savings goals yet. Set one to start tracking!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map((goal: any) => {
              const percentage = (goal.currentAmount / goal.targetAmount) * 100
              const isCompleted = percentage >= 100
              return (
                <div key={goal.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{goal.name}</p>
                      {isCompleted && <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">
                      ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                    </p>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${isCompleted ? "bg-green-500" : "bg-blue-500"}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{Math.round(percentage)}% complete</p>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
