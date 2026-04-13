"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface JdInputProps {
  value: string;
  onChange: (text: string) => void;
}

export function JdInput({ value, onChange }: JdInputProps) {
  const [url, setUrl] = useState("");
  const [fetching, setFetching] = useState(false);

  async function handleFetch() {
    if (!url.trim()) return;
    setFetching(true);
    try {
      const res = await fetch("/api/fetch-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Failed to fetch URL");
        return;
      }
      onChange(data.text);
      toast.success("Job description fetched!");
    } catch {
      toast.error("Network error. Try pasting the text directly.");
    } finally {
      setFetching(false);
    }
  }

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-slate-700">
        Job Description{" "}
        <span className="text-slate-400 font-normal">(optional — for tailored questions)</span>
      </Label>
      <Tabs defaultValue="text">
        <TabsList className="mb-2">
          <TabsTrigger value="text">Paste Text</TabsTrigger>
          <TabsTrigger value="url">Fetch from URL</TabsTrigger>
        </TabsList>
        <TabsContent value="text">
          <Textarea
            placeholder="Paste the job description here…"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={5}
            className="text-sm"
          />
        </TabsContent>
        <TabsContent value="url">
          <div className="flex gap-2">
            <Input
              placeholder="https://company.com/jobs/role"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFetch()}
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleFetch}
              disabled={fetching || !url.trim()}
              className="shrink-0"
            >
              {fetching ? "Fetching…" : "Fetch"}
            </Button>
          </div>
          {value && (
            <p className="mt-2 text-xs text-green-600">
              Job description loaded ({value.length} chars)
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
