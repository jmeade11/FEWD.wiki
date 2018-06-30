# Page Layout
Laying out pages and groups of elements on a page often involves the use of floats, flexbox or grid.  Each has advantages and challenges.  

## TL;DR Version
- For entire pages, Grid will be best but is newest and therefore has the [lowest support](https://caniuse.com/#feat=css-grid) of the three options.
- The float property has [ubiquitous support](https://caniuse.com/#search=float%3A%20left) and is the best option for supporting the widest range of visitors.
- Flexbox is great for vertically aligning elements and controlling the order of elements on the page.  It has slightly [better support](https://caniuse.com/#feat=flexbox) than grid.
- If you're undecided on which technique to use, try Float or Grid. Flexbox isn't really the best choice for laying out a whole page because it only allows us to control the layout in one direction. 
- You can get the greatest support by building your page with a basic float layout and then adding grid using [@supports](https://www.sitepoint.com/an-introduction-to-css-supports-rule-feature-queries/).   

## Working with Floats, Flexbox and Grid
Flexbox is a great choice for individual elements on the page though, so if you want to get some practice with it, try using it to layout your top navigation.

Using a combination of techniques to achieve the best outcome — mixing flexbox or floats at the element level with grid to layout your overall page for example — is not only perfectly acceptable, it's actually the best way to go.

When to use Float
Floats are great if you want to have text flow around an image or a pull quote. This is precisely what they were designed to do.
Float is also helpful for page layout if you know you really must support very old browsers like Internet Explorer. If your webpage design must be reproduced faithfully for every site visitor, using float will give you the best coverage today.
There is a technique that allows you to conditionally load styles for Internet Explorer 10 and 11. This would be an option for allowing you to use modern tools like Flexbox and Grid, but provide at least a comparable experience for those who are still using older versions of Internet Explorer. Read more about this technique here.
When to use Flexbox
Flexbox is a great option for laying out parts of your page. For example, if you have a group of elements that you want to all align in a column or row and you want to be able to have fine-grain control over the placement of the items, flexbox is the ideal option.
Flexbox is also the way to go if you want to vertically align elements in their container. No other CSS properties allow us to do this so easily and without hacks.
Flexbox is also a great choice if you have lots of similar elements that you want to layout as a collection. For example, if you have a card design, where each card links to an article or blog post, or for a gallery of thumbnail images. The flex-wrap property makes this easy and reliable.
When to use CSS Grid
Grid is the ultimate choice for laying out entire pages of content. The intuitive and declarative properties for grid areas and the breadth of properties for adding gaps; dealing with flexible sizing and wrapping; handling overlap; etc., make this the hands down winner. The only drawback is that because it is the newest standard of the three, it has the poorest support of them all. Still, support is available in all major browsers today since late last year, so this is something you should invest in learning.
Grid can also be a great option for laying out components. Components are groups of elements that together form a distinct and reuseable building block in your page. For example, if you have a card design where you'll have lots of similar cards displayed on the page, grid is a great option to layout the card itself.