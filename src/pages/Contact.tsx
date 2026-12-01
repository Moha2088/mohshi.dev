import { motion } from "framer-motion"
import { FadeInSection } from "../utils/FadeInSection"
import { useForm } from "@tanstack/react-form"
import z from "zod"
import { toast } from "@/components/ui/toast"
import { useEffect, useState } from "react"
import { FieldError } from "../components/FieldError"
import { Spinner } from "@/components/ui/spinner" 
import { usePageTitle } from "../hooks/usePageTitle"
import { TextLength } from "../components/TextLength"


const nameSchema = z.string("Name is required!").min(1, "Name is required!")
const emailSchema = z.email("Email is required!")
const subjectSchema = z.string("Subject is required!").min(1, "Subject is required!")
const messageSchema = z.string("Message is required!").min(1, "Message is required!")


const Contact = () => {

usePageTitle("Contact")
    const [hasSubmitted, setHasSubmitted] = useState<boolean>(false)
    const [maxLengthReached, setMaxLengthReached] = useState<boolean>(false)


    useEffect(() => {
        let id: number

        if(hasSubmitted) {
            id = setInterval(() => setHasSubmitted(false), 7000)
        }

        return () => clearInterval(id)
    })


    const form = useForm({
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: ""
        },
        onSubmit: async ({ value }) => {
            const { name, email, subject, message } = value

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message
                    })
                })

                if(response.ok) {
                    toast.add({
                        title: "Email sent successfully"
                    })

                    form.reset()

                    setHasSubmitted(true)
                }
            }

            catch(err) {
                toast.add({
                    title: (err as Error).name,
                    description: (err as Error).message
                })
            }
        }
    })

    return !hasSubmitted ? (
        <div>
            <FadeInSection>
                <h1 className="text-3xl font-bold mb-10">
                    Contact
                </h1>

                <p>
                    If you want to contact me for work or other purposes, fill out this form below.
                </p>
            </FadeInSection>

            <FadeInSection delay={1}>
                <div>
                    <form
                        className="flex flex-col gap-6"
                        onSubmit={ async(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            form.handleSubmit()
                        }}
                    >

                        <form.Field
                            name="name"
                            validators={{
                                onChange: nameSchema,
                            }}
                            children={(field) => {
                                const error = field.state.meta.errors[0]
                                const message = error?.message

                                return (
                                    <div className="flex justify-start items-start mt-10  flex-col gap-2">
                                        <label className="text-xs" htmlFor={field.name}>
                                            Name
                                        </label>

                                        <input
                                            id={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="Bugs Bunny"
                                            className=" bg-stone-100 dark:bg-stone-900 p-3 rounded-xl text-xs w-80"
                                        />

                                        {typeof field.state.meta.errors[0] === "object" && (
                                            <FieldError message={message} />
                                        )}
                                    </div>
                                )
                            }}
                        >
                        </form.Field>

                        <form.Field
                            name="email"
                            validators={{
                                onChange: emailSchema,
                                onChangeAsyncDebounceMs: 2000,
                            }}
                            children={ (field) => {
                                const error = field.state.meta.errors[0]
                                const message = error?.message

                                return (
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs" htmlFor={field.name}>
                                            Email
                                        </label>

                                        <input 
                                            id={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="bugs@bunny.com"
                                            className=" bg-stone-100 dark:bg-stone-900 p-3 rounded-xl text-xs w-80"
                                        />
                                        
                                        {typeof field.state.meta.errors[0] === "object" && (
                                            <FieldError message={message} />
                                        )}
                                    </div>
                                )
                            } }
                        >
                        </form.Field>

                         <form.Field
                            name="subject"
                            validators={{
                                onChange: subjectSchema,
                                onChangeAsyncDebounceMs: 2000
                            }}
                            children= {(field) => {
                                const error = field.state.meta.errors[0]
                                const message = error?.message

                                return (
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs" htmlFor={field.name}>
                                            Subject
                                        </label>

                                       <input 
                                            id={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            type="text"
                                            placeholder="Bugs bunny here!"
                                            className=" bg-stone-100 dark:bg-stone-900 p-3 rounded-xl text-xs w-80"
                                        />

                                        {typeof field.state.meta.errors[0] === "object" && (
                                            <FieldError message={message} />
                                        )}
                                    </div>
                                )
                            }}
                        >

                        </form.Field>

                        <form.Field
                            name="message"
                            validators={{
                                onChange: messageSchema,
                                onChangeAsyncDebounceMs: 2000
                            }}
                            children={(field) => {
                                const error = field.state.meta.errors[0]
                                const message = error?.message

                                return (
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs" htmlFor={field.name}>
                                            Message
                                        </label>

                                        <textarea
                                            id={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => {
                                                field.handleChange(e.target.value)
                                                setMaxLengthReached(e.target.value.trim().length >= 1500)
                                            }}
                                            placeholder="What's up doc!"
                                            className="bg-stone-100 dark:bg-stone-900 p-3 rounded-xl text-xs w-72 md:w-125 h-60"
                                        >
                                        </textarea>

                                        <TextLength
                                            maxLimitReached={maxLengthReached}
                                            maxLength={1500}
                                            textCount={field.state.value.trim().length}
                                        />

                                        {typeof field.state.meta.errors[0] === "object" && (
                                            <FieldError message={message} />
                                        )}
                                    </div>
                                )
                            }}
                        >
                        </form.Field>

                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}
                            children={([canSubmit, isSubmitting]) =>  (
                                <motion.button
                                    type="submit"
                                    disabled={!canSubmit || isSubmitting || maxLengthReached}
                                    className='mt-5 text-xs rounded-lg w-fit  px-5 py-3 cursor-pointer bg-stone-100 dark:bg-stone-900 disabled:opacity-60 disabled:cursor-not-allowed'
                                    whileHover={{ scale: 1.1 }}
                                >
                                    {isSubmitting ? <Spinner /> : "Submit"}
                                </motion.button>
                            )}
                        >
                        </form.Subscribe>
                    </form> 
                </div>
            </FadeInSection>
        </div>
    )

    : (
        <FadeInSection delay={1}>
            <div className="flex justify-center mt-20 mb-10">
                <svg
                    width="30" 
                    height="30" 
                    viewBox="0 0 24 24"
                    fill="none" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="lucide dark:stroke-white stroke-black lucide-check preview-icon"
                >
                    <path d="M20 6 9 17l-5-5"/>
                </svg>
            </div>
            
            <div className="flex flex-col gap-1 justify-center ">
                <p className="text-center">
                    Thanks for your message.
                </p>

                <p className="text-center">
                    I'll get back to you as soon as possible 
                </p>
            </div>
        </FadeInSection>
    )
}

export default Contact