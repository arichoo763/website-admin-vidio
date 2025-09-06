'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios'
import { useForm } from "react-hook-form"
import { z } from "zod"

import { useStoreModalStore } from "@/hooks/use-store-modal"
import { useState } from "react"
import { Button } from "../button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../form"
import { Input } from "../input"
import Modal from "../model"
import toast from "react-hot-toast"

const formSchema = z.object({
    name: z.string().min(1, "Nama wajib diisi"),
})

export const StoreModal = () => {
    const [loading, setLoading] = useState(false)

    const storeModal = useStoreModalStore()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "" },
    })

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            setLoading(true)
            const response = await axios.post('/api/stores', values);
            console.log(response.data);
            toast.success("Berhasil Membuat Toko")
            window.location.assign(`/${response.data.id}`)
        } catch (error: any) {
            toast.error("Gagal Membuat Toko")
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Modal
            title="Buat Store"
            description="Tambahkan Store untuk membuat produk dan kategori"
            isOpen={storeModal.isOpen}
            onClose={storeModal.onClose}
        >
            <div className="space-y-4 py-2 pb-4" >
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Nama Toko" {...field}
                                            disabled={loading}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="gap-2 pt-6 space-x-2 flex items-center justify-end w-full">
                            <Button disabled={loading} type="button" variant="outline" onClick={storeModal.onClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={form.formState.isSubmitting || loading}>
                                {loading ? "Saving..." : "Continue"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </Modal>
    )
}
