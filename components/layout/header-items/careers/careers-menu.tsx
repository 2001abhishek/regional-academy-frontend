import Link from "next/link"
import { MegaMenu } from "../mega-menu"

const popularCareers = [
    "Ias Officer",
    "Pilot",
    "Company Secretary Cs",
    "Drug Inspector",
    "Police Officer",
    "Veterinary Doctor Veterinarian",
    "Loco Pilot",
    "Investment Banker",
    "Doctor",
    "Army Officer",
    "Chartered Accountant",
    "Probationary Officer",
    "Crime Investigation Department Cid Officer",
    "Fashion Designer",
    "Central Reserve Police Force",
    "Air Traffic Controller",
    "Indian Forest Service Ifs Officer",
    "Air Hostess",
    "Chief Officer Merchant Navy",
    "Narcotics Officer",
    "Air Force Officer"
]

export function CareersMenu() {
    return (
        <MegaMenu
            contentTitle="Popular Careers"
            viewAllHref="/careers"
            viewAllLabel="View All Careers"
            minWidth="1000px"
        >
            <div className="grid grid-cols-4 gap-x-8 gap-y-3">
                {popularCareers.map((career) => (
                    <Link
                        key={career}
                        href={`/careers/${career.toLowerCase().replace(/ /g, "-")}`}
                        className="text-sm text-gray-500 hover:text-primary transition-colors block leading-tight"
                    >
                        {career}
                    </Link>
                ))}
            </div>
        </MegaMenu>
    )
}
