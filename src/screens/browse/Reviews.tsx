import { Pill } from '../../components/Pill'
import { PhotoMosaic, RatingSummary, ReviewCard } from '../../components/Reviews'
import { Group, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { reviews } from '../../data/browse'
import { placeholderRating } from '../../data/experiences'

export function Reviews() {
  const goBack = useGoBack()
  return (
    <Screen>
      <TopNav title="Reviews and photos" onLeft={goBack} />
      <RatingSummary score={placeholderRating.score} count={placeholderRating.reviews} shares={reviews.shares} />
      <Group row>{reviews.tags.map((tag) => <Pill key={tag}>{tag}</Pill>)}</Group>
      <PhotoMosaic photos={['flash', 'run', 'chips']} more={86} />
      {reviews.all.map((review) => <ReviewCard key={review.name} {...review} />)}
    </Screen>
  )
}
