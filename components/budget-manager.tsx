import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, AlertCircle } from "lucide-react"

interface BudgetManagerProps {
  budgets: any[]
}

export default function BudgetManager({ budgets }: BudgetManagerProps) {
  return (
    <Card className="bg-white dark:bg-slate-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Budget Management</CardTitle>
          <CardDescription>Set and track your spending limits</CardDescription>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4" />
          New Budget
        </Button>
      </CardHeader>
      <CardContent>
        {budgets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {budgets.map((budget) => (
              <div key={budget.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{budget.category}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Budget: ${budget.limit}</p>
                  </div>
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="h-2 bg-blue-500 rounded-full"
                    style={{
                      width: `${Math.min((budget.spent / budget.limit) * 100, 100)}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  ${budget.spent} of ${budget.limit} spent
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">No budgets created yet. Set up your first budget!</div>
        )}
      </CardContent>
    </Card>
  )
}
