"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, TrendingUp, TrendingDown } from "lucide-react"

interface TransactionsListProps {
  transactions: any[]
  onEdit: (transaction: any) => void
  onDelete: (id: string) => void
}

export default function TransactionsList({ transactions, onEdit, onDelete }: TransactionsListProps) {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card className="bg-white dark:bg-slate-800">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>{transactions.length} total transactions</CardDescription>
      </CardHeader>
      <CardContent>
        {sortedTransactions.length > 0 ? (
          <div className="space-y-2">
            {sortedTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className={`p-2 rounded-full ${
                      transaction.type === "income" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    }`}
                  >
                    {transaction.type === "income" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 dark:text-white">{transaction.category}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {transaction.description || "No description"}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(transaction.date).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="text-right mr-4">
                  <p
                    className={`text-lg font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}
                  >
                    {transaction.type === "income" ? "+" : "-"}${transaction.amount.toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => onEdit(transaction)}
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => onDelete(transaction.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">No transactions yet. Add one to get started!</div>
        )}
      </CardContent>
    </Card>
  )
}
