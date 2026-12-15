"use client"

import { FormEvent, useState } from "react"
import { motion } from "framer-motion"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { Magnetic } from "@/components/motion/magnetic"
import { Reveal, revealEase } from "@/components/motion/reveal"
import { Check, CheckCircle, Clock, Copy, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContourBackground } from "@/components/contour-background"
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/lib/site-config"
import { servicesData } from "@/lib/services-data"
import { toast } from "sonner"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefono",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Ubicacion",
    value: "Bogota, Colombia",
    href: "/#contacto",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun - Vie: 8am - 6pm",
    href: "/#contacto",
  },
] as const

type ContactFormState = {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

const initialFormState: ContactFormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormState)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null)

  function handleCopy(event: React.MouseEvent, value: string, label: string) {
    event.preventDefault()
    event.stopPropagation()
    navigator.clipboard.writeText(value)
    toast.success(`${label} copiado al portapapeles`)
    setCopiedLabel(label)
    setTimeout(() => setCopiedLabel(null), 2000)
  }

  const selectedService = servicesData.find((service) => service.slug === formData.service)

  function updateField(field: keyof ContactFormState, value: string) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function buildLeadMessage() {
    return [
      "Hola, quiero solicitar informacion sobre un servicio de topografia.",
      `Nombre: ${formData.name}`,
      `Telefono: ${formData.phone}`,
      `Correo: ${formData.email}`,
      `Servicio: ${selectedService?.title || "No especificado"}`,
      `Proyecto: ${formData.message}`,
    ].join("\n")
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (typeof window === "undefined") {
      return
    }

    setIsSubmitting(true)
    const toastId = toast.loading("Enviando tu solicitud de cotización por correo...")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success("¡Solicitud enviada! Hemos enviado una confirmación a tu correo.", {
          id: toastId,
        })
        
        // Guardar copia del mensaje
        const message = buildLeadMessage()
        
        // Resetear formulario
        setFormData(initialFormState)

        // Redirigir a WhatsApp de forma complementaria después de 1.5 segundos
        setTimeout(() => {
          window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer")
        }, 1500)
      } else {
        throw new Error("SMTP send failed")
      }
    } catch (error) {
      console.error("Error al enviar formulario:", error)
      toast.error("El servidor de correo no respondió, pero abriremos WhatsApp para cotizar.", {
        id: toastId,
      })
      
      const message = buildLeadMessage()
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer")
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass =
    "w-full border-0 border-b border-border bg-transparent px-0 pb-3 pt-2 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-secondary"

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-border bg-muted/40 py-24 lg:py-32">
      <ContourBackground variant="subtle" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionLabel index="04">Contacto</SectionLabel>
            <SplitHeading className="type-headline mt-6 text-foreground">
              ¿Listo para iniciar su <span className="text-secondary">proyecto</span>?
            </SplitHeading>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Cuéntenos qué necesita medir. Cada solicitud llega estructurada para responderle con precisión.
              </p>
            </Reveal>

            <dl className="mt-12 border-t border-border">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.07, ease: revealEase }}
                  className="group flex items-center justify-between gap-4 border-b border-border py-5"
                >
                  <a href={item.href} className="flex min-w-0 items-center gap-4">
                    <item.icon className="h-5 w-5 shrink-0 text-secondary" />
                    <div className="min-w-0">
                      <dt className="coord-label text-muted-foreground">{item.label}</dt>
                      <dd className="truncate font-medium text-foreground transition-colors group-hover:text-secondary">{item.value}</dd>
                    </div>
                  </a>
                  {(item.label === "Telefono" || item.label === "Email") && (
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, item.value, item.label)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
                      title={`Copiar ${item.label}`}
                      aria-label={`Copiar ${item.label}`}
                    >
                      {copiedLabel === item.label ? <Check className="h-4 w-4 text-secondary" /> : <Copy className="h-4 w-4" />}
                    </button>
                  )}
                </motion.div>
              ))}
            </dl>

            <Magnetic className="mt-10 inline-block">
              <Button asChild size="lg" className="h-14 rounded-full bg-[#15803D] px-8 text-base text-white hover:bg-[#166534]">
                <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Escríbanos por WhatsApp
                </a>
              </Button>
            </Magnetic>
          </div>

          <Reveal className="lg:col-span-7" y={40}>
            <form onSubmit={handleSubmit} className="frame-ticks relative border border-border bg-card p-6 sm:p-10">
              <div className="mb-10 flex items-center justify-between border-b border-border pb-5">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">Solicite una cotización</h3>
                <span className="coord-label text-muted-foreground">Ficha · 01</span>
              </div>

              <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="coord-label block text-muted-foreground">Nombre completo</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={(e) => updateField("name", e.target.value)} required className={fieldClass} placeholder="Su nombre" />
                </div>
                <div>
                  <label htmlFor="phone" className="coord-label block text-muted-foreground">Teléfono</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={(e) => updateField("phone", e.target.value)} required className={fieldClass} placeholder="+57 300 000 0000" />
                </div>
                <div>
                  <label htmlFor="email" className="coord-label block text-muted-foreground">Correo electrónico</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={(e) => updateField("email", e.target.value)} required className={fieldClass} placeholder="correo@ejemplo.com" />
                </div>
                <div>
                  <label htmlFor="service" className="coord-label block text-muted-foreground">Servicio de interés</label>
                  <select id="service" name="service" value={formData.service} onChange={(e) => updateField("service", e.target.value)} required className={fieldClass}>
                    <option value="">Seleccione un servicio</option>
                    {servicesData.map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="coord-label block text-muted-foreground">Descripción del proyecto</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={(e) => updateField("message", e.target.value)} required className={`${fieldClass} resize-none`} placeholder="Área del predio, ubicación, objetivo del estudio, fecha estimada…" />
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex max-w-sm items-start gap-3 text-xs leading-6 text-muted-foreground">
                  <CheckCircle className="mt-1 h-4 w-4 flex-none text-secondary" />
                  Al enviar, recibirá confirmación por correo y abriremos WhatsApp con el resumen del proyecto.
                </p>
                <Magnetic>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="group h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-secondary disabled:opacity-70">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Enviar solicitud
                        <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
