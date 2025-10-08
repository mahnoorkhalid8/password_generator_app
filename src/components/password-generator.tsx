"use client";

import { useState } from "react";
import { Card, CardHeader, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function PasswordGenerator() {
    const [length, setLength] = useState(16);
    const [includeUpper, setIncludeUpper] = useState(true);
    const [includeLower, setIncludeLower] = useState(true);
    const [includeNum, setIncludeNum] = useState(true);
    const [includeSys, setIncludeSys] = useState(true);
    const [password, setPassword] = useState("");

    const handleGenerate = () => {
        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*(){}[]|;:.,<>?";

        let chars = "";
        if (includeUpper) chars += upper;
        if (includeLower) chars += lower;
        if (includeNum) chars += numbers;
        if (includeSys) chars += symbols;

        if (!chars) {
            alert("Please select at least one character type!");
            return;
        }

        let result = "";
        for (let i = 0; i < length; i++) {
            result += chars[Math.floor(Math.random() * chars.length)];
        }
        setPassword(result);
    };

    const handleCopy = () => {
        if (!password) return;
        navigator.clipboard.writeText(password);
        alert("Copied to clipboard!!!!")
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            <Card className="w-full max-w-md p-6 shadow-lg">
                <CardHeader>
                    <CardTitle>Password Generator</CardTitle>
                    <CardDescription>
                        Generate a strong password with your preferred options.
                    </CardDescription>  
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="length">Password Length</Label>
                        <Input id="length" type="number" min={8} max={32} value={length} onChange={(e) => setLength(Number(e.target.value))}/>
                    </div>

                    <div className="space-y-2">
                        <Label>Include:</Label>
                        <div className="flex flex-col space-y-1">
                            <Label className="flex items-center space-x-2">
                                <Checkbox checked={includeUpper} onCheckedChange={(c) => setIncludeUpper(Boolean(c))} />
                                <span>Uppercase Letters</span>
                            </Label>

                            <Label className="flex items-center space-x-2">
                                <Checkbox checked={includeLower} onCheckedChange={(c) => setIncludeLower(Boolean(c))} />
                                <span>Lowercase Letters</span>
                            </Label>

                            <Label className="flex items-center space-x-2">
                                <Checkbox checked={includeNum} onCheckedChange={(c) => setIncludeNum(Boolean(c))} />
                                <span>Numbers</span>
                            </Label>

                            <Label className="flex items-center space-x-2">
                                <Checkbox checked={includeSys} onCheckedChange={(c) => setIncludeSys(Boolean(c))} />
                                <span>Symbols</span>
                            </Label>
                        </div>
                    </div>

                    <Button onClick={handleGenerate} className="w-full">
                        Generate Password
                    </Button>

                    <div className="flex space-x-2">
                        <Input value={password} readOnly className="flex-1" />
                        <Button onClick={handleCopy}>Copy</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}