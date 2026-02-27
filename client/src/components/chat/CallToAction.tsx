import { Button } from '@/components/ui/button'
import {Link} from 'react-router-dom'
import ChatInput from './ChatBox'

export default function StatsSection() {
    return (
        <section>
            <div className="py-12">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="space-y-6 text-center">
                        <h2 className="text-foreground text-balance text-3xl font-semibold lg:text-4xl">Your AI Health Assistant<br/> Anytime</h2>
                        <div className="flex justify-center gap-3">
                            {/* <ChatInput/> */}
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}