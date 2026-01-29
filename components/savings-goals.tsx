import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Target } from "lucide-react"

interface SavingsGoalsProps {
  goals: any[]
}

export default function SavingsGoals({ goals }: SavingsGoalsProps) {
  return (
    <Card className="bg-white dark:bg-slate-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Savings Goals</CardTitle>
          <CardDescription>Track your financial objectives</CardDescription>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4" />
          New Goal
        </Button>
      </CardHeader>
      <CardContent>
        {goals.length > 0 ? (
          <div className="space-y-4">
            {goals.map((goal) => {
              const progress = (goal.current / goal.target) * 100
              return (
                <div key={goal.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <Target className="w-4 h-4 text-purple-600" />
                        {goal.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Target: ${goal.target}</p>
                    </div>
                    <span className="text-sm font-medium text-purple-600">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                    <div
                      className="h-3 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    ${goal.current.toFixed(2)} of ${goal.target.toFixed(2)} saved
                  </p>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">No savings goals yet. Create one to start saving!</div>
        )}
      </CardContent>
    </Card>
  )
}
