"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

export default function BabyShowerPage() {
  const [name, setName] = useState("")
  const [gender, setGender] = useState("")
  const [date, setDate] = useState<Date>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!date) {
      alert("Por favor selecciona una fecha")
      return
    }

    setIsSubmitting(true)

    try {
      // Format date as dd-mm-yyyy
      const formattedDate = format(date, "dd-MM-yyyy")

      // Prepare payload
      const payload = {
        name: name,
        isBoy: gender === "nino",
        date: formattedDate,
      }

      console.log("[v0] Submitting form data:", payload)

      // POST to Google Apps Script
      const response = await fetch(
        process.env.NEXT_PUBLIC_APPS_SCRIPT_URL!,
        {
          method: "POST",
          mode: "no-cors", // Google Apps Script requires no-cors mode
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      )

      console.log("[v0] Form submitted successfully")

      // Show success message
      setIsSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setName("")
        setGender("")
        setDate(undefined)
        setIsSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error("[v0] Error submitting form:", error)
      alert("Hubo un error al enviar tu predicción. Por favor intenta de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-honeycomb relative overflow-hidden">
      {/* Decorative bees */}
      <div className="absolute top-8 right-12 animate-float">
        <div className="text-4xl">🐝</div>
      </div>
      <div className="absolute top-24 left-16 animate-float-delayed">
        <div className="text-3xl">🐝</div>
      </div>
      <div className="absolute top-40 right-1/4 animate-float-slow">
        <div className="text-2xl">🐝</div>
      </div>

      {/* Event Date Badge */}
      <div className="absolute top-6 right-6 bg-amber-100 border-2 border-amber-400 rounded-full px-6 py-3 shadow-lg">
        <p className="text-amber-900 font-semibold text-sm md:text-base text-center">01 de Noviembre, 2025</p>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-20 pb-12">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Winnie the Pooh Illustration */}
          <div className="mb-8 relative">
            <img
              src="/cute-baby-winnie-the-pooh-bear-sitting-with-honey-.jpg"
              alt="Baby Winnie the Pooh"
              className="w-64 h-64 md:w-80 md:h-80 object-contain winnie-fade"
            />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-amber-900 mb-6 font-storybook leading-tight text-balance">
            ¡Adivina cuándo nace Alana o Máximo!
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-amber-800 max-w-2xl leading-relaxed font-serif mb-12">
            Mis padres, Alvaro Perea y Yuliana Echavarria, quieren que adivinen en el baby shower mi fecha exacta de
            nacimiento.
          </p>
        </div>

        {/* Form Card */}
        <Card className="max-w-lg mx-auto bg-yellow-50/95 backdrop-blur-sm border-2 border-amber-200 shadow-2xl p-8 md:p-10">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🍯</div>
              <h2 className="text-2xl font-serif text-amber-900 mb-2">¡Gracias por tu predicción!</h2>
              <p className="text-amber-800">Te esperamos en el baby shower</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl md:text-3xl font-bold text-amber-900 text-center mb-8">
                Déjanos saber cuándo crees que nazco
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-amber-900 font-semibold text-base">
                Tu nombre
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Escribe tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-white border-amber-300 focus:border-amber-500 focus:ring-amber-500 text-amber-900 placeholder:text-amber-400"
              />
            </div>

            {/* Gender Radio Group */}
            <div className="space-y-3">
              <Label className="text-amber-900 font-semibold text-base">¿Qué crees que seré?</Label>
              <RadioGroup value={gender} onValueChange={setGender} required className="flex gap-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nina" id="nina" className="border-amber-500 text-amber-600" />
                  <Label htmlFor="nina" className="text-amber-800 cursor-pointer font-medium">
                    Niña (Alana)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nino" id="nino" className="border-amber-500 text-amber-600" />
                  <Label htmlFor="nino" className="text-amber-800 cursor-pointer font-medium">
                    Niño (Máximo)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Date Picker */}
            <div className="space-y-2">
              <Label className="text-amber-900 font-semibold text-base">Fecha de nacimiento</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal bg-white border-amber-300 hover:bg-amber-50 hover:border-amber-500",
                      !date && "text-amber-400",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-amber-600" />
                    {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-yellow-50 border-amber-300">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    locale={es}
                    className="text-amber-900"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
            >
              {isSubmitting ? "Enviando..." : "Enviar"}
            </Button>
          </form>
            </>
          )}
        </Card>

        {/* Decorative honey pot */}
        <div className="flex justify-center mt-12">
          <div className="text-6xl animate-bounce-slow">🍯</div>
        </div>
      </div>
    </div>
  )
}
