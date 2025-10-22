# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createNewStory, getStoriesByGenre, likeChapter, getChaptersForStory } from '@dataconnect/generated';


// Operation CreateNewStory:  For variables, look at type CreateNewStoryVars in ../index.d.ts
const { data } = await CreateNewStory(dataConnect, createNewStoryVars);

// Operation GetStoriesByGenre:  For variables, look at type GetStoriesByGenreVars in ../index.d.ts
const { data } = await GetStoriesByGenre(dataConnect, getStoriesByGenreVars);

// Operation LikeChapter:  For variables, look at type LikeChapterVars in ../index.d.ts
const { data } = await LikeChapter(dataConnect, likeChapterVars);

// Operation GetChaptersForStory:  For variables, look at type GetChaptersForStoryVars in ../index.d.ts
const { data } = await GetChaptersForStory(dataConnect, getChaptersForStoryVars);


```