import { UnderDevelopment } from "@/components/404"

export default function NotFound() {
    return (
        <UnderDevelopment
            title="This Platform is Under Development"
            message="The page you're looking for doesn't exist or is under development. Stay tuned!"
            showHomeButton={true}
        />
    )
}
