import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  email: z.string().email("E-mail inválido"),
  company: z.string().min(2, "Informe sua empresa"),
  phone: z.string().min(8, "Telefone inválido"),
  projectType: z.string().min(1, "Selecione o tipo de projeto"),
  budget: z.string().min(1, "Selecione uma faixa de orçamento"),
  message: z.string().min(10, "Conte um pouco mais sobre o projeto"),
});

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    return { success: true, data };
  });
