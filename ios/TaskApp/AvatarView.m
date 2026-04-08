#import \"AvatarView.h\"

@implementation AvatarView

- (void)setName:(NSString *)name {
  _name = name;
  [self setNeedsDisplay];
}

- (UIColor *)generateColor:(NSString *)name {
  if (!name || name.length == 0) return [UIColor grayColor];
  
  NSInteger hash = 0;
  for (int i = 0; i < name.length; i++) {
    unichar c = [name characterAtIndex:i];
    hash = c + (hash << 5) - hash;
  }
  
  CGFloat hue = (ABS(hash) % 360) / 360.0;
  return [UIColor colorWithHue:hue saturation:0.65 brightness:0.8 alpha:1.0];
}

- (NSString *)getInitials:(NSString *)name {
  if (!name || name.length == 0) return @\"\";
  
  NSArray *words = [name componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];
  NSMutableArray *validWords = [NSMutableArray array];
  for (NSString *word in words) {
    if (word.length > 0) [validWords addObject:word];
  }
  
  if (validWords.count == 0) return @\"\";
  if (validWords.count == 1) {
    NSString *word = validWords[0];
    return word.length >= 2 ? [[word substringToIndex:2] uppercaseString] : [[word substringToIndex:1] uppercaseString];
  }
  
  NSString *first = [validWords[0] substringToIndex:1];
  NSString *last = [[validWords lastObject] substringToIndex:1];
  return [[NSString stringWithFormat:@\"%@%@\", first, last] uppercaseString];
}

- (void)drawRect:(CGRect)rect {
  [super drawRect:rect];
  
  CGContextRef context = UIGraphicsGetCurrentContext();
  
  // Draw circle
  UIColor *bgColor = [self generateColor:self.name];
  [bgColor setFill];
  CGContextFillEllipseInRect(context, rect);
  
  // Draw text
  NSString *initials = [self getInitials:self.name];
  if (initials.length > 0) {
    CGFloat radius = MIN(rect.size.width, rect.size.height) / 2.0;
    UIFont *font = [UIFont boldSystemFontOfSize:radius * 0.8];
    NSDictionary *attributes = @{
      NSFontAttributeName: font,
      NSForegroundColorAttributeName: [UIColor whiteColor]
    };
    
    CGSize textSize = [initials sizeWithAttributes:attributes];
    CGRect textRect = CGRectMake(
      (rect.size.width - textSize.width) / 2.0,
      (rect.size.height - textSize.height) / 2.0,
      textSize.width,
      textSize.height
    );
    
    [initials drawInRect:textRect withAttributes:attributes];
  }
}

@end

