"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, TrendingUp, Wallet, Target } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FinanceDashboard from "@/components/finance-dashboard"
import TransactionForm from "@/components/transaction-form"
import TransactionsList from "@/components/transactions-list"
import BudgetManager from "@/components/budget-manager"
import SavingsGoals from "@/components/savings-goals"

export default function Home() {
  const [showTransactionForm, setShowTransactionForm] = useState(false)
  const [transactions, setTransactions] = useState<any[]>([])
  const [budgets, setBudgets] = useState<any[]>([])
  const [goals, setGoals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingTransaction, setEditingTransaction] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("dashboard")

  const fetchData = async () => {
    try {
      setLoading(true)
      const [transRes, budgetRes, goalsRes] = await Promise.all([
        fetch("http://localhost:8080/api/transactions"),
        fetch("http://localhost:8080/api/budgets"),
        fetch("http://localhost:8080/api/goals"),
      ])

      if (transRes.ok) setTransactions(await transRes.json())
      if (budgetRes.ok) setBudgets(await budgetRes.json())
      if (goalsRes.ok) setGoals(await goalsRes.json())
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleTransactionCreated = () => {
    setShowTransactionForm(false)
    setEditingTransaction(null)
    fetchData()
  }

  const handleEdit = (transaction: any) => {
    setEditingTransaction(transaction)
    setShowTransactionForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return
    try {
      await fetch(`http://localhost:8080/api/transactions/${id}`, { method: "DELETE" })
      fetchData()
    } catch (error) {
      console.error("Error deleting:", error)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 dark:from-slate-950 dark:via-blue-950 dark:to-teal-950">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
              <Wallet className="w-10 h-10 text-blue-600" />
              Finance Tracker
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Manage your budget, track expenses, and achieve your savings goals
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingTransaction(null)
              setShowTransactionForm(!showTransactionForm)
            }}
            size="lg"
            className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
            <TabsTrigger value="dashboard" className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="transactions" className="flex items-center gap-1">
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">Transactions</span>
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Budget</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Goals</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              </div>
            ) : (
              <FinanceDashboard transactions={transactions} budgets={budgets} goals={goals} />
            )}
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            {showTransactionForm && (
              <Card className="border-2 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="text-blue-600">
                    {editingTransaction ? "Edit Transaction" : "Add New Transaction"}
                  </CardTitle>
                  <CardDescription>
                    {editingTransaction ? "Update your transaction details" : "Record a new income or expense"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <TransactionForm transaction={editingTransaction} onSuccess={handleTransactionCreated} />
                </CardContent>
              </Card>
            )}

            <TransactionsList transactions={transactions} onEdit={handleEdit} onDelete={handleDelete} />
          </TabsContent>

          <TabsContent value="budget">
            <BudgetManager budgets={budgets} />
          </TabsContent>

          <TabsContent value="goals">
            <SavingsGoals goals={goals} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
