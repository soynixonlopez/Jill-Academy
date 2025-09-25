import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { CodePlayground } from '@/components/playground/CodePlayground'
import { PyRunner } from '@/components/python/PyRunner'
import { Quiz } from '@/components/lesson/Quiz'
import { Hint } from '@/components/lesson/Hint'

export const mdxComponents = {
  CodePlayground,
  PyRunner,
  Quiz,
  Hint,
}

export async function serializeMDX(content: string) {
  return await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      ],
    },
  })
}

export { MDXRemote }
export type { MDXRemoteSerializeResult }
