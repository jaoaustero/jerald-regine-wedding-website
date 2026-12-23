import { preloadList, site } from '../content'
import { useIntro } from '../hooks/useIntro'
import { usePaperReveal } from '../hooks/usePaperReveal'
import { Attire } from '../components/organisms/Attire'
import { Entourage } from '../components/organisms/Entourage'
import { Footer } from '../components/organisms/Footer'
import { Gifts } from '../components/organisms/Gifts'
import { Hero } from '../components/organisms/Hero'
import { Letter } from '../components/organisms/Letter'
import { Loader } from '../components/organisms/Loader'
import { Location } from '../components/organisms/Location'
import { Photos } from '../components/organisms/Photos'
import { Rsvp } from '../components/organisms/Rsvp'
import { Schedule } from '../components/organisms/Schedule'
import { InvitationTemplate } from '../components/templates/InvitationTemplate'

/**
 * The whole site: one page that opens like a letter and reads top to bottom.
 */
export function HomePage() {
	const intro = useIntro(preloadList)
	const paper = usePaperReveal(intro.stage)
	const loader = intro.stage !== 'done' && (
		<Loader
			stage={intro.stage}
			pct={intro.pct}
			couple={site.couple}
			text={site.loader}
			letterRef={paper.letterRef}
			foldsRef={paper.foldsRef}
			onOpen={intro.open}
		/>
	)
	return (
		<InvitationTemplate
			overlay={loader}
			header={<Hero unfolding={intro.stage === 'unfold'} entered={intro.heroIn} titleRef={paper.titleRef} />}
			footer={<Footer onReplay={intro.replay} />}
		>
			<Letter />
			<Photos />
			<Location />
			<Schedule />
			<Entourage />
			<Attire />
			<Gifts />
			<Rsvp />
		</InvitationTemplate>
	)
}
