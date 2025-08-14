"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Github, Key, Lock, Mail, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { createClient } from "@/lib/supabase/client"

// Validation Schemas
const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  rememberMe: z.boolean().optional(),
})

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setError(null)
    setMessage(null)
    form.reset()
  }

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setError(null)
    setMessage(null)

    if (isLogin) {
      // Handle Login
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      })
      if (error) {
        setError(error.message)
      } else {
        router.push("/dashboard")
      }
    } else {
      // Handle Sign Up
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
      })
      if (error) {
        setError(error.message)
      } else {
        setMessage("Check your email for the confirmation link!")
      }
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl lg:grid lg:grid-cols-2 lg:gap-8">
        <div className="flex items-center justify-center py-12">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-2xl">{isLogin ? "Login" : "Create an account"}</CardTitle>
              <CardDescription>
                {isLogin ? "Enter your email below to login to your account" : "Enter your details to get started"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
                <div className="grid grid-cols-2 gap-6">
                  <Button variant="outline" type="button">
                    <Github className="mr-2 h-4 w-4" /> Github
                  </Button>
                  <Button variant="outline" type="button">
                    <Mail className="mr-2 h-4 w-4" /> Magic Link
                  </Button>
                </div>
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="m@example.com" {...form.register("email")} />
                  {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    {isLogin && <Link href="#" className="ml-auto inline-block text-sm underline">Forgot password?</Link>}
                  </div>
                  <Input id="password" type="password" {...form.register("password")} />
                   {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
                </div>
                {isLogin && (
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember-me" {...form.register("rememberMe")} />
                    <Label htmlFor="remember-me" className="text-sm font-normal">Remember me</Label>
                  </div>
                )}
                {error && <p className="text-sm text-destructive">{error}</p>}
                {message && <p className="text-sm text-green-500">{message}</p>}
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Processing..." : (isLogin ? "Login" : "Create account")}
                </Button>
              </form>
              <div className="mt-4 text-center text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                <button onClick={toggleMode} className="underline">
                  {isLogin ? "Sign up" : "Login"}
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="hidden lg:flex flex-col justify-center space-y-8 bg-primary/10 p-10 rounded-lg">
          <div className="flex items-start gap-4">
            <div className="bg-primary p-3 rounded-full"><Key className="h-6 w-6 text-primary-foreground" /></div>
            <div>
              <h3 className="text-xl font-bold">Secure Authentication</h3>
              <p className="text-muted-foreground">Powered by Supabase for reliable and secure user management.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-primary p-3 rounded-full"><Lock className="h-6 w-6 text-primary-foreground" /></div>
            <div>
              <h3 className="text-xl font-bold">Protected & Private</h3>
              <p className="text-muted-foreground">Your data is yours. We ensure privacy with industry-standard security.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-primary p-3 rounded-full"><User className="h-6 w-6 text-primary-foreground" /></div>
            <div>
              <h3 className="text-xl font-bold">Personalized Experience</h3>
              <p className="text-muted-foreground">Manage your credits, view usage, and customize settings.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
