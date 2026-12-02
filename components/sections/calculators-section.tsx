"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import {
  Activity,
  Flame,
  Scale,
  Utensils,
  Sparkles,
  ArrowRight,
  Droplets,
  HeartPulse,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CalculatorsSection() {
  const ref = React.useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  const [activeTab, setActiveTab] = React.useState<"bmi" | "diet">("bmi")

  // BMI State
  const [unit, setUnit] = React.useState<"metric" | "imperial">("metric")
  const [metricHeight, setMetricHeight] = React.useState<number>(175) // cm
  const [metricWeight, setMetricWeight] = React.useState<number>(75) // kg
  const [feet, setFeet] = React.useState<number>(5)
  const [inches, setInches] = React.useState<number>(9)
  const [lbsWeight, setLbsWeight] = React.useState<number>(165)

  // Diet / TDEE State
  const [gender, setGender] = React.useState<"male" | "female">("male")
  const [dietAge, setDietAge] = React.useState<number>(26)
  const [dietHeight, setDietHeight] = React.useState<number>(175) // cm
  const [dietWeight, setDietWeight] = React.useState<number>(75) // kg
  const [activity, setActivity] = React.useState<number>(1.55) // Moderate
  const [goal, setGoal] = React.useState<"cut_heavy" | "cut" | "maintain" | "bulk_lean" | "bulk_heavy">("cut")

  // BMI Calculations
  const calculatedBMI = React.useMemo(() => {
    let hM = 0
    let wKg = 0

    if (unit === "metric") {
      hM = metricHeight / 100
      wKg = metricWeight
    } else {
      const totalInches = feet * 12 + inches
      hM = (totalInches * 2.54) / 100
      wKg = lbsWeight * 0.45359237
    }

    if (hM <= 0 || wKg <= 0) return 0
    return parseFloat((wKg / (hM * hM)).toFixed(1))
  }, [unit, metricHeight, metricWeight, feet, inches, lbsWeight])

  const bmiCategory = React.useMemo(() => {
    if (calculatedBMI < 18.5) {
      return {
        label: "Underweight",
        color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
        advice: "Focus on caloric surplus and strength hypertrophy. Target +300-500 kcal surplus with progressive overload.",
        badgeColor: "#60a5fa",
        meterPercent: Math.min(Math.max(((calculatedBMI - 14) / (40 - 14)) * 100, 5), 25),
      }
    } else if (calculatedBMI >= 18.5 && calculatedBMI < 24.9) {
      return {
        label: "Healthy / Optimal",
        color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
        advice: "Ideal foundation! Focus on body recomposition, increasing lean muscle density and athletic performance.",
        badgeColor: "#34d399",
        meterPercent: Math.min(Math.max(((calculatedBMI - 14) / (40 - 14)) * 100, 25), 52),
      }
    } else if (calculatedBMI >= 25 && calculatedBMI < 29.9) {
      return {
        label: "Overweight / High Mass",
        color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
        advice: "If you lift heavily, this may be muscle mass. Otherwise, a moderate 300 kcal deficit + lifting will sculpt lean physique.",
        badgeColor: "#fbbf24",
        meterPercent: Math.min(Math.max(((calculatedBMI - 14) / (40 - 14)) * 100, 52), 75),
      }
    } else {
      return {
        label: "Obese / Excess Fat",
        color: "text-rose-400 border-rose-500/30 bg-rose-500/10",
        advice: "Recommended: Guided personal training with Coach Dharun. Prioritize daily step count, structured calorie deficit, and joint-friendly compound movements.",
        badgeColor: "#f87171",
        meterPercent: Math.min(Math.max(((calculatedBMI - 14) / (40 - 14)) * 100, 75), 98),
      }
    }
  }, [calculatedBMI])

  const idealWeightRange = React.useMemo(() => {
    let hM = unit === "metric" ? metricHeight / 100 : ((feet * 12 + inches) * 2.54) / 100
    const minKg = (18.5 * hM * hM).toFixed(1)
    const maxKg = (24.9 * hM * hM).toFixed(1)
    if (unit === "metric") {
      return `${minKg} kg – ${maxKg} kg`
    }
    const minLbs = (parseFloat(minKg) * 2.20462).toFixed(1)
    const maxLbs = (parseFloat(maxKg) * 2.20462).toFixed(1)
    return `${minLbs} lbs – ${maxLbs} lbs`
  }, [unit, metricHeight, feet, inches])

  // Diet / TDEE Calculations (Mifflin-St Jeor)
  const dietResults = React.useMemo(() => {
    // BMR
    let bmr = 0
    if (gender === "male") {
      bmr = 10 * dietWeight + 6.25 * dietHeight - 5 * dietAge + 5
    } else {
      bmr = 10 * dietWeight + 6.25 * dietHeight - 5 * dietAge - 161
    }

    const tdee = Math.round(bmr * activity)

    // Goal Calorie Target
    let targetCalories = tdee
    if (goal === "cut_heavy") targetCalories = tdee - 500
    else if (goal === "cut") targetCalories = tdee - 300
    else if (goal === "maintain") targetCalories = tdee
    else if (goal === "bulk_lean") targetCalories = tdee + 250
    else if (goal === "bulk_heavy") targetCalories = tdee + 500

    targetCalories = Math.max(targetCalories, 1200)

    // High performance bodybuilding/athletic macro split:
    // Protein: 2.0g per kg bodyweight (4 kcal/g)
    const proteinGrams = Math.round(dietWeight * 2.0)
    const proteinCalories = proteinGrams * 4

    // Fat: 25% of target calories (9 kcal/g)
    const fatCalories = Math.round(targetCalories * 0.25)
    const fatGrams = Math.round(fatCalories / 9)

    // Remaining calories for Carbohydrates (4 kcal/g)
    const carbCalories = Math.max(targetCalories - proteinCalories - fatCalories, 0)
    const carbGrams = Math.round(carbCalories / 4)

    // Water intake (Approx 38ml per kg bodyweight + 0.5L for training)
    const waterLiters = ((dietWeight * 0.038) + 0.5).toFixed(1)

    return {
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      proteinGrams,
      proteinCalories,
      fatGrams,
      fatCalories,
      carbGrams,
      carbCalories,
      waterLiters,
    }
  }, [gender, dietWeight, dietHeight, dietAge, activity, goal])

  return (
    <section
      id="calculators"
      ref={ref}
      className="section-pad relative overflow-hidden bg-background"
      aria-labelledby="calculators-heading"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 size-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <SectionHeader
            eyebrow="Free Tools from Coach Dharun"
            title="Calculate Your Physique Metrics"
            subtitle="Measure where you stand today and calculate the exact daily macronutrient blueprint required to hit your dream physique with Coach Dharun."
            id="calculators-heading"
          />
        </motion.div>

        {/* Tab Selector */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-sm border border-gold/20 bg-card p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => setActiveTab("bmi")}
              className={`flex items-center gap-2 rounded-sm px-6 py-3 font-sans text-sm font-semibold transition-all duration-200 ${
                activeTab === "bmi"
                  ? "bg-gold text-background-alt shadow-[0_0_15px_rgba(212,175,55,0.35)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Scale size={16} />
              BMI &amp; Weight Assessment
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("diet")}
              className={`flex items-center gap-2 rounded-sm px-6 py-3 font-sans text-sm font-semibold transition-all duration-200 ${
                activeTab === "diet"
                  ? "bg-gold text-background-alt shadow-[0_0_15px_rgba(212,175,55,0.35)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Utensils size={16} />
              Diet, TDEE &amp; Macro Calculator
            </button>
          </div>
        </div>

        {/* Tab 1: BMI Calculator */}
        {activeTab === "bmi" && (
          <motion.div
            key="bmi-tab"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Input Form Column */}
            <div className="lg:col-span-6 rounded-sm border border-gold/15 bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-gold/10 pb-4">
                <h3 className="font-display text-2xl font-light text-foreground">
                  Body Mass Index
                </h3>
                {/* Metric / Imperial toggle */}
                <div className="flex rounded border border-gold/20 bg-background-alt p-0.5 text-xs font-sans">
                  <button
                    type="button"
                    onClick={() => setUnit("metric")}
                    className={`px-3 py-1 rounded transition-colors ${
                      unit === "metric" ? "bg-gold text-background-alt font-bold" : "text-muted-foreground"
                    }`}
                  >
                    Metric (cm / kg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("imperial")}
                    className={`px-3 py-1 rounded transition-colors ${
                      unit === "imperial" ? "bg-gold text-background-alt font-bold" : "text-muted-foreground"
                    }`}
                  >
                    Imperial (ft / lbs)
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-6">
                {unit === "metric" ? (
                  <>
                    {/* Height Metric */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-sm font-sans">
                        <label htmlFor="metric-height" className="eyebrow text-muted-foreground">Height</label>
                        <span className="font-mono text-gold font-semibold">{metricHeight} cm</span>
                      </div>
                      <input
                        id="metric-height"
                        type="range"
                        min="120"
                        max="220"
                        value={metricHeight}
                        onChange={(e) => setMetricHeight(Number(e.target.value))}
                        className="accent-gold h-2 bg-background-alt rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Weight Metric */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-sm font-sans">
                        <label htmlFor="metric-weight" className="eyebrow text-muted-foreground">Body Weight</label>
                        <span className="font-mono text-gold font-semibold">{metricWeight} kg</span>
                      </div>
                      <input
                        id="metric-weight"
                        type="range"
                        min="35"
                        max="160"
                        value={metricWeight}
                        onChange={(e) => setMetricWeight(Number(e.target.value))}
                        className="accent-gold h-2 bg-background-alt rounded-lg cursor-pointer"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Height Imperial */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="feet-input" className="eyebrow text-muted-foreground">Feet</label>
                        <input
                          id="feet-input"
                          type="number"
                          min="3"
                          max="7"
                          value={feet}
                          onChange={(e) => setFeet(Number(e.target.value))}
                          className="rounded-sm border border-gold/15 bg-background-alt px-4 py-2.5 font-mono text-foreground focus:border-gold focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="inches-input" className="eyebrow text-muted-foreground">Inches</label>
                        <input
                          id="inches-input"
                          type="number"
                          min="0"
                          max="11"
                          value={inches}
                          onChange={(e) => setInches(Number(e.target.value))}
                          className="rounded-sm border border-gold/15 bg-background-alt px-4 py-2.5 font-mono text-foreground focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Weight Imperial */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-sm font-sans">
                        <label htmlFor="lbs-weight" className="eyebrow text-muted-foreground">Weight</label>
                        <span className="font-mono text-gold font-semibold">{lbsWeight} lbs</span>
                      </div>
                      <input
                        id="lbs-weight"
                        type="range"
                        min="80"
                        max="350"
                        value={lbsWeight}
                        onChange={(e) => setLbsWeight(Number(e.target.value))}
                        className="accent-gold h-2 bg-background-alt rounded-lg cursor-pointer"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Range Reference Table */}
              <div className="mt-8 rounded border border-gold/10 bg-background-alt p-4">
                <p className="eyebrow mb-2 text-xs text-gold-muted">WHO Reference Standards</p>
                <div className="grid grid-cols-4 gap-2 text-center text-xs font-sans">
                  <div className="p-1.5 rounded bg-card/60">
                    <span className="text-blue-400 block font-semibold">&lt; 18.5</span>
                    <span className="text-muted-foreground text-[10px]">Under</span>
                  </div>
                  <div className="p-1.5 rounded bg-card/60">
                    <span className="text-emerald-400 block font-semibold">18.5–24.9</span>
                    <span className="text-muted-foreground text-[10px]">Healthy</span>
                  </div>
                  <div className="p-1.5 rounded bg-card/60">
                    <span className="text-amber-400 block font-semibold">25–29.9</span>
                    <span className="text-muted-foreground text-[10px]">Over</span>
                  </div>
                  <div className="p-1.5 rounded bg-card/60">
                    <span className="text-rose-400 block font-semibold">30+</span>
                    <span className="text-muted-foreground text-[10px]">Obese</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Column */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-sm border border-gold/20 bg-card p-6 sm:p-8 relative overflow-hidden">
              <div
                className="pointer-events-none absolute top-0 right-0 size-60 rounded-full bg-gold/5 blur-2xl"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-gold">Your Assessment</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${bmiCategory.color}`}>
                    {bmiCategory.label}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-display text-6xl font-light text-foreground sm:text-7xl">
                    {calculatedBMI}
                  </span>
                  <span className="eyebrow text-muted-foreground">BMI Score</span>
                </div>

                {/* Animated Meter Bar */}
                <div className="mt-6">
                  <div className="h-3 w-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 via-amber-400 to-rose-500 relative p-0.5 shadow-inner">
                    <div
                      className="absolute -top-2 size-5 -translate-x-1/2 rounded-full border-2 border-background bg-foreground shadow-lg transition-all duration-300"
                      style={{ left: `${bmiCategory.meterPercent}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] font-mono text-muted-foreground">
                    <span>14.0</span>
                    <span>18.5</span>
                    <span>25.0</span>
                    <span>30.0</span>
                    <span>40.0+</span>
                  </div>
                </div>

                {/* Ideal Weight Card */}
                <div className="mt-6 rounded-sm border border-gold/15 bg-background-alt p-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-gold" />
                    <p className="eyebrow text-foreground/80">Ideal Weight for Your Height</p>
                  </div>
                  <p className="mt-1.5 font-display text-2xl text-gold-gradient font-light">
                    {idealWeightRange}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {bmiCategory.advice}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gold/10">
                <Button
                  asChild
                  className="w-full bg-gold text-background-alt font-semibold hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                >
                  <Link href="/#articles" className="flex items-center justify-center gap-2">
                    Read Fat Loss &amp; Muscle Guides
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab 2: Diet / TDEE / Macro Calculator */}
        {activeTab === "diet" && (
          <motion.div
            key="diet-tab"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Input Config Column */}
            <div className="lg:col-span-6 rounded-sm border border-gold/15 bg-card p-6 sm:p-8">
              <div className="border-b border-gold/10 pb-4">
                <h3 className="font-display text-2xl font-light text-foreground">
                  Diet &amp; Caloric Parameters
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Mifflin-St Jeor metabolic calculation tuned for athletic physique transformation.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                {/* Gender & Age */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="diet-gender" className="eyebrow text-muted-foreground">Gender</label>
                    <select
                      id="diet-gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value as "male" | "female")}
                      className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-sans text-sm text-foreground focus:border-gold focus:outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="diet-age" className="eyebrow text-muted-foreground">Age</label>
                    <input
                      id="diet-age"
                      type="number"
                      min="14"
                      max="85"
                      value={dietAge}
                      onChange={(e) => setDietAge(Number(e.target.value))}
                      className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-mono text-sm text-foreground focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Height & Weight */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="diet-height" className="eyebrow text-muted-foreground">Height (cm)</label>
                    <input
                      id="diet-height"
                      type="number"
                      min="120"
                      max="220"
                      value={dietHeight}
                      onChange={(e) => setDietHeight(Number(e.target.value))}
                      className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-mono text-sm text-foreground focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="diet-weight" className="eyebrow text-muted-foreground">Weight (kg)</label>
                    <input
                      id="diet-weight"
                      type="number"
                      min="35"
                      max="180"
                      value={dietWeight}
                      onChange={(e) => setDietWeight(Number(e.target.value))}
                      className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-mono text-sm text-foreground focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Activity Level */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="diet-activity" className="eyebrow text-muted-foreground">Activity Level</label>
                  <select
                    id="diet-activity"
                    value={activity}
                    onChange={(e) => setActivity(Number(e.target.value))}
                    className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-sans text-sm text-foreground focus:border-gold focus:outline-none"
                  >
                    <option value={1.2}>Sedentary (Desk job, minimal exercise)</option>
                    <option value={1.375}>Lightly Active (Gym 1–3 days/wk)</option>
                    <option value={1.55}>Moderately Active (Gym 3–5 days/wk)</option>
                    <option value={1.725}>Very Active (Hard training 6–7 days/wk)</option>
                    <option value={1.9}>Athlete / Heavy Labor (2x workouts/day)</option>
                  </select>
                </div>

                {/* Goal Selector */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="diet-goal" className="eyebrow text-muted-foreground">Primary Physique Goal</label>
                  <select
                    id="diet-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as any)}
                    className="rounded-sm border border-gold/15 bg-background-alt px-3 py-2.5 font-sans text-sm text-foreground focus:border-gold focus:outline-none"
                  >
                    <option value="cut_heavy">Aggressive Fat Shred (-500 kcal deficit)</option>
                    <option value="cut">Moderate Fat Loss &amp; Recomp (-300 kcal deficit)</option>
                    <option value="maintain">Weight Maintenance &amp; Strength (0 deficit)</option>
                    <option value="bulk_lean">Lean Muscle Building (+250 kcal surplus)</option>
                    <option value="bulk_heavy">Mass Hypertrophy &amp; Heavy Bulking (+500 kcal)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Macro Breakdown & Nutrition Target */}
            <div className="lg:col-span-6 rounded-sm border border-gold/20 bg-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-gold/10 pb-4">
                  <span className="eyebrow text-gold">Target Daily Blueprint</span>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Activity size={14} className="text-gold" />
                    <span>TDEE: {dietResults.tdee} kcal</span>
                  </div>
                </div>

                {/* Main Calorie Output */}
                <div className="mt-6 flex items-center justify-between rounded-sm border border-gold/20 bg-background-alt p-5">
                  <div>
                    <span className="eyebrow text-muted-foreground">Daily Calorie Target</span>
                    <p className="font-display text-4xl font-light text-gold-gradient sm:text-5xl">
                      {dietResults.targetCalories}{" "}
                      <span className="text-lg font-sans font-normal text-muted-foreground">kcal/day</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="eyebrow text-muted-foreground">BMR</span>
                    <p className="font-mono text-lg text-foreground/80">{dietResults.bmr} kcal</p>
                  </div>
                </div>

                {/* Macro Split Grid */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {/* Protein */}
                  <div className="rounded-sm border border-gold/15 bg-background-alt p-4 text-center">
                    <div className="flex items-center justify-center gap-1 text-gold">
                      <Flame size={14} />
                      <span className="eyebrow text-gold">Protein</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-light text-foreground sm:text-3xl">
                      {dietResults.proteinGrams}g
                    </p>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {dietResults.proteinCalories} kcal
                    </span>
                  </div>

                  {/* Carbs */}
                  <div className="rounded-sm border border-gold/15 bg-background-alt p-4 text-center">
                    <div className="flex items-center justify-center gap-1 text-gold-light">
                      <Activity size={14} />
                      <span className="eyebrow text-gold-light">Carbs</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-light text-foreground sm:text-3xl">
                      {dietResults.carbGrams}g
                    </p>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {dietResults.carbCalories} kcal
                    </span>
                  </div>

                  {/* Fats */}
                  <div className="rounded-sm border border-gold/15 bg-background-alt p-4 text-center">
                    <div className="flex items-center justify-center gap-1 text-amber-300">
                      <HeartPulse size={14} />
                      <span className="eyebrow text-amber-300">Fats</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-light text-foreground sm:text-3xl">
                      {dietResults.fatGrams}g
                    </p>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {dietResults.fatCalories} kcal
                    </span>
                  </div>
                </div>

                {/* Additional Guidelines */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded border border-gold/10 bg-background-alt/60 p-3">
                    <Droplets size={18} className="text-blue-400 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Hydration Target</p>
                      <p className="font-mono text-sm font-semibold text-foreground">
                        {dietResults.waterLiters} Liters/day
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded border border-gold/10 bg-background-alt/60 p-3">
                    <Utensils size={18} className="text-gold shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Meal Frequency</p>
                      <p className="font-mono text-sm font-semibold text-foreground">
                        3–4 Meals + Shake
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-gold/10">
                <Button
                  asChild
                  className="w-full bg-gold text-background-alt font-semibold hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                >
                  <Link href="/#articles" className="flex items-center justify-center gap-2">
                    Read Complete TDEE &amp; Nutrition Guide
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
