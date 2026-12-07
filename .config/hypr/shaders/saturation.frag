



#version 300 es

precision mediump float;

in vec2 v_texcoord;
uniform sampler2D tex;

layout(location = 0) out vec4 fragColor;

void main() {
    vec4 color = texture(tex, v_texcoord);

    float saturation = 1.0;

    float gray = dot(
        color.rgb,
        vec3(0.2126, 0.7152, 0.0722)
    );

    vec3 result = mix(vec3(gray), color.rgb, saturation);

    fragColor = vec4(result, color.a);
}
