"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { QRCodeCanvas } from "qrcode.react"
import { Download, Link as LinkIcon, FileSignature } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const formSchema = z.object({
  url: z.string().url({ message: "Please enter a valid URL." }),
  filename: z.string().optional(),
})

export function QrGenerator() {
  const [qrValue, setQrValue] = useState<string>("")
  const [submittedFilename, setSubmittedFilename] = useState<string>("")

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
      filename: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setQrValue(values.url)
    setSubmittedFilename(values.filename || "qrcode")
  }

  const handleDownload = () => {
    const canvas = document.getElementById("qr-code-canvas") as HTMLCanvasElement
    if (!canvas) return

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream")

    const downloadLink = document.createElement("a")
    downloadLink.href = pngUrl
    downloadLink.download = `${submittedFilename}.png`
    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)
  }

  return (
    <Card className="w-full max-w-md shadow-2xl shadow-primary/10">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">QR Generator</CardTitle>
        <CardDescription>Enter a URL to generate a QR code for Vaidehi.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <div className="relative flex items-center">
                    <LinkIcon className="absolute left-3 h-5 w-5 text-muted-foreground" />
                    <FormControl>
                      <Input placeholder="https://example.com" className="pl-10" {...field} />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="filename"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Optional: Filename</FormLabel>
                   <div className="relative flex items-center">
                    <FileSignature className="absolute left-3 h-5 w-5 text-muted-foreground" />
                    <FormControl>
                      <Input placeholder="my-qrcode" className="pl-10" {...field} />
                    </FormControl>
                  </div>
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full text-lg py-6">
              Generate QR Code
            </Button>
          </form>
        </Form>
      </CardContent>
      {qrValue && (
        <>
          <Separator className="my-4" />
          <CardFooter className="flex flex-col items-center justify-center gap-6 animate-in fade-in duration-500">
            <div className="p-4 bg-white rounded-lg border-2 border-primary/20 shadow-inner">
                <QRCodeCanvas
                    id="qr-code-canvas"
                    value={qrValue}
                    size={256}
                    bgColor={"#ffffff"}
                    fgColor={"#000000"}
                    level={"H"}
                    includeMargin={true}
                />
            </div>
            <Button onClick={handleDownload} variant="secondary" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Download PNG
            </Button>
          </CardFooter>
        </>
      )}
    </Card>
  )
}
