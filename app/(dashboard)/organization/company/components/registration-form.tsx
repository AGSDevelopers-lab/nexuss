import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { companyProfile } from "../constants/company";

export function RegistrationForm() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Registration Details
                </CardTitle>

                <CardDescription>
                    Government registrations and statutory identifiers.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <div className="grid gap-6 md:grid-cols-2">

                    <div className="space-y-2">
                        <Label htmlFor="cin">
                            CIN Number
                        </Label>

                        <Input
                            id="cin"
                            defaultValue={companyProfile.cin}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="gstin">
                            GSTIN
                        </Label>

                        <Input
                            id="gstin"
                            defaultValue={companyProfile.gst}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="pan">
                            PAN Number
                        </Label>

                        <Input
                            id="pan"
                            defaultValue={companyProfile.pan}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="pf">
                            PF Registration
                        </Label>

                        <Input
                            id="pf"
                            defaultValue={companyProfile.pfRegistration}
                        />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="esi">
                            ESI Registration
                        </Label>

                        <Input
                            id="esi"
                            defaultValue={companyProfile.esiRegistration}
                        />
                    </div>

                </div>
                <div className="flex justify-end gap-3">
                    <Button variant="outline">
                        Cancel
                    </Button>
                    <Button>
                        Save Changes
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}