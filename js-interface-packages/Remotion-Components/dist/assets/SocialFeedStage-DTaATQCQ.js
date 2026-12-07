var e=`import React from 'react';
import {StageLayout, type StageLayoutProps} from '@lib/core';

export interface SocialFeedStageProps extends Omit<StageLayoutProps, 'platform'> {
  /** Target social feed aspect profile (defaults to \`'facebook-feed-4x5'\`). */
  platform?: 'facebook-feed-4x5' | 'square-1x1';
}

export const SocialFeedStage: React.FC<SocialFeedStageProps> = ({
  platform = 'facebook-feed-4x5',
  ...rest
}) => <StageLayout platform={platform} {...rest} />;
`;export{e as default};