"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Sales Manager",
    company: "TechVision Solutions",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    content:
      "This CRM has transformed how we manage our sales pipeline. We've increased our conversion rate by 40% in just 3 months!",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Business Owner",
    company: "Creative Minds Agency",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    content:
      "The WhatsApp integration is a game-changer. Our team now spends less time switching between tools and more time closing deals.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Operations Director",
    company: "Growth Ventures Ltd",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
    content:
      "D-Code's support team is exceptional. They help us customize the CRM to fit our unique workflow perfectly.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-[#4BA3FF]/10 px-4 py-2 text-sm font-medium text-[#4BA3FF]">
            Success Stories
          </span>
          <h2 className="mb-4 text-3xl font-bold text-[#0C1A4B] sm:text-4xl text-balance">
            What our customers are saying
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#0C1A4B]/60">
            Join over 1,000 businesses that are transforming their sales processes with our CRM platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative overflow-hidden rounded-2xl border border-[#0C1A4B]/10 bg-gradient-to-br from-[#4BA3FF]/5 to-white p-8 transition-all duration-300 hover:border-[#4BA3FF]/30 hover:shadow-lg hover:shadow-[#4BA3FF]/10"
            >
              {/* Star Rating */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="mb-6 text-[#0C1A4B]/70 leading-relaxed">"{testimonial.content}"</p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-[#0C1A4B]/10 pt-6">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-[#0C1A4B]">{testimonial.name}</h4>
                  <p className="text-sm text-[#0C1A4B]/60">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
